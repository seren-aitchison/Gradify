// School 17: Clinical Pharmacy and Medicines Optimisation. UK, as at 2026.
// Format: kit/course/notes.js. Standard: docs/CURRICULUM_CONTENT_STANDARD.md
// EDUCATION ONLY. Services and their specifications change, and differ across the four nations: check the
// current service specifications, the BNF, the SPC and local guidance. Any dose or example is illustrative.
export default `
## The clinical check
S: Every prescription gets a clinical check before supply: is this medicine, at this dose, right for this person now? It's the pharmacist's core safety task, alongside the legal check and the accuracy check.
O: Describe the elements of a clinical check
O: Decide when a prescription needs an intervention before supply
T: Clinical check | A pharmacist's assessment that a prescribed medicine is appropriate for the individual: indication, dose, interactions, contraindications and monitoring
T: Accuracy check | The final check that what has been dispensed matches the prescription
H: What to check
- **Indication**: is it right for the condition, and consistent with guidance (for example NICE or local formularies)?
- **Dose, frequency, route and duration**: appropriate for age, weight and renal and hepatic function? Check the BNF.
- **Interactions** with other medicines, foods and alcohol.
- **Contraindications and cautions**: pregnancy, breastfeeding, allergies, conditions.
- **Monitoring**: blood tests or observations needed and up to date (for example INR, lithium levels, renal function).
- **Changes**: a new medicine, a dose change, or a stopped medicine that's still being supplied.
D: pha-clinical-check
H: Making it work
- Use the patient medication record, the Summary Care Record or GP record where available, and ask the person.
- Some checks need information only the person can give: other medicines bought or prescribed elsewhere, pregnancy, how they actually take it.
- If something isn't right, don't supply until it's resolved with the prescriber, and record the intervention.
D: pha-check-sources
K: Check indication, dose, interactions, contraindications and monitoring for this person, using their records and conversation; intervene before supply if needed.
!: Checking only that the dose is within BNF limits, without asking whether the medicine is right for this person.
Q: Name five elements of a clinical check. | For example indication, dose, interactions, contraindications and monitoring.
Q: What should you do if a clinical problem is found? | Resolve it with the prescriber before supplying, and record the intervention.
SUM: The clinical check asks whether the medicine is appropriate for this person now.
SUM: Use records and conversation; intervene and record when needed.
SRC: Joint Formulary Committee, British National Formulary | guidance | 2026 | https://bnf.nice.org.uk/
SRC: Royal Pharmaceutical Society, Medicines, Ethics and Practice: clinical checks | guidance | 2025
M1#pharmacy-u17-01-q1@1: Which question belongs to the clinical rather than the legal check? | Is the dose right for this person's kidneys? | Is the prescriber's signature present? | Is the prescription in date? | Is the patient's address present? | Is the form the correct colour? | Renal dosing is part of the clinical check; the others are legal requirements.
M2#pharmacy-u17-01-q2@2: A repeat prescription arrives for lithium; the last level was 9 months ago. What's the best action? | Contact the prescriber about overdue monitoring | Supply as usual, as the GP is responsible | Supply, and note it for the next review | Halve the dose until a level is taken | Refuse to supply until a level is done | Lithium needs regular monitoring; overdue tests should be raised with the prescriber.
M2#pharmacy-u17-01-q3@1: What information often comes only from talking to the person? | Medicines bought elsewhere and how they take them | The dose and strength printed on the label | The prescriber's name and practice address | Whether the item is on the repeat template | The date the prescription was issued | Records don't show OTC use or actual use.

## Medicines reconciliation
S: Medicines reconciliation makes sure the list of medicines a person is taking is accurate when they move between care settings. Errors at admission and discharge are common, and pharmacy teams are well placed to prevent them.
O: Describe the process of medicines reconciliation
O: Identify and resolve common discrepancies
T: Medicines reconciliation | Obtaining an accurate list of a person's current medicines and comparing it with prescribed medicines at a transfer of care
T: Discrepancy | A difference between sources or between the list and what's prescribed, which may be intended or unintended
H: The process
- **Collect** information from at least two sources: the person or carer, the GP record or Summary Care Record, the person's own medicines, and the previous discharge letter.
- **Check** for discrepancies: omissions, extra medicines, wrong doses or formulations, stopped medicines still prescribed.
- **Communicate** and document: resolve discrepancies with the prescriber and record the outcome.
- NICE recommends reconciliation within 24 hours of admission to hospital (sooner where needed).
D: pha-medrec-sources
D: nurs-med-reconciliation
H: Common problems
- High-risk omissions: anticoagulants, insulin, antiepileptics, Parkinson's medicines (timing critical), and medicines for long-term conditions.
- Over-the-counter and herbal products, and medicines from specialist clinics, are often missing from GP records.
- Intended changes without explanation (for example a medicine stopped for low blood pressure) need confirming, not reversing.
D: pha-medrec-omissions
K: Use at least two sources, find discrepancies, resolve them with the prescriber and document; omissions of critical medicines are the biggest risk.
!: Restarting a medicine that was deliberately stopped before admission, because it's still on an old list.
Q: How many sources should be used for reconciliation? | At least two.
Q: Name two medicines where omission is especially risky. | For example insulin and Parkinson's medicines (also anticoagulants and antiepileptics).
SUM: Reconciliation compares sources at every transfer of care.
SUM: Resolve discrepancies with the prescriber and record the outcome.
SRC: NICE NG5, Medicines optimisation: the safe and effective use of medicines | guidance | 2015 | https://www.nice.org.uk/guidance/ng5
SRC: Royal Pharmaceutical Society, Keeping patients safe when they transfer between care providers: getting the medicines right | guidance | 2012 | https://www.rpharms.com/
M1#pharmacy-u17-02-q1@1: How soon does NICE recommend reconciliation after hospital admission? | Within 24 hours | Within 1 week | Within 1 month | At discharge only | Only if asked | NICE NG5 recommends reconciliation within 24 hours of admission.
M2#pharmacy-u17-02-q2@2: Which omission on admission is most time-critical? | Levodopa for Parkinson's disease | A daily vitamin D supplement | An emollient cream | A laxative taken when needed | A weekly bisphosphonate | Missed Parkinson's doses can cause rapid deterioration.
M3#pharmacy-u17-02-q3@2: A medicine on the GP list isn't in the person's own supply. What should you do? | Find out whether it was stopped, and why, before continuing it | Restart it straight away, as it is still on the GP's list | Remove it from the list, as it must be an old item | Continue it at half the dose until the GP confirms | Ask the family to bring in the person's supply | It may have been stopped deliberately; confirm with the person and the GP.

## Drug interactions in practice
S: Interactions are common, but most aren't clinically important. Pharmacists must find the ones that matter for this person and decide what to do: avoid, adjust, monitor or simply advise.
O: Assess the clinical significance of a drug interaction for an individual
O: Choose an appropriate management for an interaction
T: Clinically significant interaction | An interaction likely to cause harm or loss of effect for this person, given the drugs, doses and their circumstances
T: BNF interaction severity | The BNF's classification of interactions by severity and evidence
H: Assessing significance
- Check the interaction in the BNF (and Stockley's for detail): severity, evidence and mechanism.
- Consider the person: dose, duration, kidney and liver function, age, other risk factors (such as low potassium with QT-prolonging drugs).
- Consider timing: has the person taken the combination safely for years, or is it new?
D: nurs-interaction-types
D: pha-cyp-table
H: Managing interactions
- **Avoid**: choose an alternative (for example a different antibiotic with simvastatin).
- **Adjust**: change the dose or timing (for example separating doses of levothyroxine and calcium).
- **Monitor**: blood tests or symptoms (for example INR when an antibiotic is added to warfarin).
- **Advise**: tell the person what to look for and when to seek help.
- High-risk combinations to know well: warfarin with many drugs; serotonergic combinations; QT-prolonging combinations; NSAIDs with anticoagulants, ACE inhibitors or diuretics; strong CYP3A4 inhibitors with simvastatin; methotrexate with trimethoprim.
D: pha-interaction-manage
D: pha-high-risk-combos
K: Judge each interaction for this person; then avoid, adjust, monitor or advise, and record what you did.
!: Contacting the prescriber about every flagged interaction, including trivial ones, so that the important ones lose impact.
Q: Name four ways to manage an interaction. | Avoid, adjust (dose or timing), monitor, and advise.
Q: Why is methotrexate with trimethoprim dangerous? | Both are antifolates, so together they can cause severe bone marrow suppression.
SUM: Assess interactions for the individual, not just the drug pair.
SUM: Manage by avoiding, adjusting, monitoring or advising.
SRC: Joint Formulary Committee, British National Formulary: interactions | guidance | 2026 | https://bnf.nice.org.uk/interactions/
SRC: Preston CL (editor), Stockley's Drug Interactions, Pharmaceutical Press | secondary | 2025
M2#pharmacy-u17-03-q1@1: Levothyroxine and calcium carbonate interact. How is this usually managed? | Separate the doses by several hours | Stop the levothyroxine | Double the calcium | Take them together with milk | No action is ever needed | Calcium reduces levothyroxine absorption; separating doses avoids it (check the BNF).
M2#pharmacy-u17-03-q2@2: A person stable on warfarin starts an antibiotic. What's the usual management? | Monitor the INR more closely | Stop warfarin during the course | Double the warfarin dose | No change or monitoring | Switch warfarin to aspirin | Many antibiotics can change the INR; closer monitoring is usual.
M3#pharmacy-u17-03-q3@1: Which combination carries a risk of serotonin syndrome? | Tramadol with sertraline | Paracetamol with amoxicillin | Simvastatin with amlodipine | Omeprazole with metformin | Salbutamol with beclometasone | Both have serotonergic effects, which add together.

## Identifying and managing adverse drug reactions
S: Many symptoms people report are adverse drug reactions (ADRs). Recognising them, judging how likely the drug is to be responsible, and acting appropriately is a core clinical skill.
O: Assess whether a symptom is likely to be an adverse drug reaction
O: Manage suspected ADRs and record them correctly
T: Causality assessment | Judging how likely a drug caused a reaction, using timing, known effects, dechallenge and rechallenge
T: Dechallenge | Stopping or reducing the drug and seeing whether the reaction improves
H: Assessing an ADR
- **Timing**: did the symptom start after the drug was started or the dose increased?
- **Plausibility**: is it a known effect (check the SPC and BNF)?
- **Other causes**: could the illness or another drug explain it?
- **Dechallenge**: did it improve when the drug was stopped or reduced?
- Tools such as the Naranjo scale give a structured score.
D: pha-adr-causality
D: nurs-adr-types
H: Managing
- Decide with the prescriber whether to stop, reduce, switch, or continue with monitoring or symptom treatment.
- Record allergies and intolerances accurately and distinctly: a true allergy (such as anaphylaxis to penicillin) differs from a side effect (such as nausea).
- Report suspected ADRs to the MHRA through the Yellow Card scheme where appropriate.
- Watch for prescribing cascades: a side effect treated with another drug (for example ankle swelling from amlodipine treated with a diuretic).
D: pha-prescribing-cascade
K: Ask about timing, known effects, other causes and dechallenge; record allergies accurately, avoid prescribing cascades, and report through Yellow Card.
!: Missing a prescribing cascade, where a new drug is added to treat an unrecognised side effect of another.
Q: What is a prescribing cascade? | When a side effect of one drug is treated as a new condition with another drug.
Q: What is dechallenge? | Stopping or reducing a drug to see whether the reaction improves.
SUM: Assess causality using timing, plausibility, other causes and dechallenge.
SUM: Record reactions accurately and watch for prescribing cascades.
SRC: Naranjo CA and others, A method for estimating the probability of adverse drug reactions, Clinical Pharmacology and Therapeutics 30: 239–245 | primary | 1981
SRC: Joint Formulary Committee, British National Formulary: adverse reactions to drugs | guidance | 2026 | https://bnf.nice.org.uk/
M2#pharmacy-u17-04-q1@1: Ankle swelling begins after starting amlodipine, and a diuretic is added. What's this? | A prescribing cascade | A drug allergy | Good practice | A type B reaction | Medication adherence | The side effect is treated with another drug instead of reviewing the cause.
M2#pharmacy-u17-04-q2@2: A person reports nausea with an antibiotic. How should it be recorded? | As an intolerance or side effect, not an allergy | As a severe penicillin allergy | Not at all | As anaphylaxis | As a contraindication to all antibiotics | Mislabelling side effects as allergies limits future treatment.
M3#pharmacy-u17-04-q3@1: A rash appears two days after starting a new drug and settles when it's stopped. What does this suggest? | A probable ADR, supported by timing and dechallenge | A coincidence, since rashes are common anyway | A definite allergy, confirmed by rechallenge | An interaction with another of their medicines | A sign the drug isn't working as it should | Temporal association and positive dechallenge support causality.

## Reporting adverse reactions: the Yellow Card scheme
S: The Yellow Card scheme is how the MHRA collects reports of suspected adverse reactions and problems with medicines and devices. Reports from pharmacists and patients help detect safety signals that trials miss.
O: Describe what should be reported to the Yellow Card scheme
O: Explain how reporting contributes to medicines safety
T: Yellow Card scheme | The MHRA's system for reporting suspected adverse drug reactions and other problems with medicines and medical devices
T: Black triangle (▼) | The symbol for medicines under additional monitoring, for which all suspected reactions should be reported
H: What to report
- For black triangle medicines: all suspected reactions, however minor.
- For established medicines: serious suspected reactions (fatal, life-threatening, disabling, causing hospital admission or congenital abnormality), even if already known.
- All suspected reactions in children, and to herbal and unlicensed products.
- Also: defective or falsified medicines, and problems with medical devices, e-cigarettes and some other products.
- Anyone can report: health professionals, patients and carers, online or through the app.
D: pha-yellow-card-what
D: pha-serious-adr
H: Why it matters
- Rare and long-term reactions often appear only after a medicine is widely used.
- Reports are analysed for signals, leading to warnings in the MHRA's Drug Safety Update, changes to SPCs or withdrawal.
- You don't need to be certain the drug caused the reaction: a suspicion is enough.
- When you report, also make sure the reaction is managed: tell the prescriber where the person needs review, and record it in the person's record so the drug isn't restarted by mistake.
D: med-yellow-card
K: Report all suspected reactions to black triangle drugs and in children, and serious reactions to any drug, through Yellow Card; suspicion is enough.
!: Not reporting because you aren't sure the drug was responsible.
Q: For which medicines should all suspected reactions be reported? | Black triangle (▼) medicines (and all medicines in children).
Q: Who can submit a Yellow Card report? | Anyone: health professionals, patients and carers.
SUM: Yellow Card collects suspected ADRs and product problems.
SUM: Reporting detects safety signals; suspicion is enough to report.
SRC: MHRA, Yellow Card scheme: guidance for healthcare professionals | guidance | 2026 | https://yellowcard.mhra.gov.uk/
SRC: MHRA, Drug Safety Update | guidance | 2026 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u17-05-q1@2: Who can submit a Yellow Card report? | Anyone, including patients | Only doctors | Only pharmacists | Only the manufacturer | Only hospital staff | Patients and carers can report as well as professionals.
M2#pharmacy-u17-05-q2@1: Which reaction should be reported for an established (non-▼) medicine? | A serious reaction such as a hospital admission | Mild nausea already in the leaflet | A headache that resolved in an hour | Any reaction in an adult, however minor | None, as it's established | For established medicines, report serious suspected reactions.
M2#pharmacy-u17-05-q3@2: You suspect, but aren't sure, that a ▼ medicine caused a rash. What should you do? | Report it: suspicion is enough | Wait until you're certain | Report only if it was severe | Ask the manufacturer first | Do nothing | All suspected reactions to black triangle medicines should be reported.

## Interventions and documentation
S: When a pharmacist identifies a problem and acts on it, that's an intervention. Recording it clearly protects the person, communicates with other professionals and shows the value of pharmacy.
O: Make and communicate clinical interventions effectively
O: Document interventions completely and consistently
T: Clinical intervention | An action by a pharmacist to resolve or prevent a medicines-related problem
T: SOAP note | A structured note: Subjective, Objective, Assessment, Plan
H: Making an intervention
- Identify the problem clearly (for example dose too high for renal function, interaction, omission).
- Gather the relevant facts: kidney function, other medicines, what the person says.
- Contact the prescriber with a specific recommendation, using a structure such as SBAR.
- Agree the outcome, explain it to the person, and make sure the supply reflects it.
D: pha-intervention-steps
H: Documentation
- Record: date and time, the person, the problem, the evidence, who was contacted, the recommendation, the outcome and who made the record.
- In clinical notes, a SOAP structure helps: what the person reports, objective findings, your assessment and the plan.
- Record in the patient medication record or clinical system so the information is available next time.
- Categorise interventions (for example by type and potential severity) so the pharmacy can audit them and share learning.
D: pha-soap
K: Identify the problem, recommend a specific solution to the prescriber, agree the outcome and record it fully.
!: Recording "spoke to GP, all fine" without the problem, the recommendation or the outcome.
Q: What does SOAP stand for? | Subjective, Objective, Assessment, Plan.
Q: Name four things an intervention record should include. | For example the problem, who was contacted, the recommendation and the outcome.
SUM: Interventions resolve medicines problems with a specific recommendation.
SUM: Complete records communicate and protect.
SRC: Royal Pharmaceutical Society, Medicines, Ethics and Practice: records | guidance | 2025
SRC: NHS Improvement, SBAR communication tool | guidance | 2018 | https://www.england.nhs.uk/
M1#pharmacy-u17-06-q1@2: What does the "A" in SOAP stand for? | Assessment | Action | Allergy | Advice | Accuracy | SOAP: Subjective, Objective, Assessment, Plan.
M2#pharmacy-u17-06-q2@1: Which is the most useful intervention record? | Problem, recommendation, who was contacted and outcome | "Spoke to the GP about the dose; all fine now, thanks" | "Interaction noted on PMR; patient counselled as usual" | A tick and initials on the prescription form itself | The date and time of the call to the surgery | A complete record lets others understand what happened and why.
M2#pharmacy-u17-06-q3@2: What's the best way to raise a dose concern with a prescriber? | State the problem, the evidence and a specific recommendation | Ask whether the dose is right, without giving any context | Ask the patient to go back to the surgery and check | Adjust the dose on the label and inform the surgery later | Leave a brief note asking the prescriber to call back | Specific recommendations are acted on more readily.

## Medicines optimisation
S: Medicines optimisation looks at the whole of a person's medicines and their outcomes, not single prescriptions. It aims for the right medicines, in the right doses, that the person understands and wants to take.
O: Describe the principles of medicines optimisation
O: Apply them to people with multiple long-term conditions
T: Medicines optimisation | A person-centred approach to safe and effective medicines use to get the best outcomes
T: Polypharmacy | The use of multiple medicines; problematic when the harms or burden outweigh the benefits
H: Principles (Royal Pharmaceutical Society)
- Aim to understand the person's experience.
- Evidence-based choice of medicines.
- Ensure medicines use is as safe as possible.
- Make medicines optimisation part of routine practice.
D: pha-rps-principles
H: In practice
- Review the whole list against the person's goals: are the medicines still needed, effective, safe and acceptable?
- Polypharmacy can be appropriate; it becomes problematic when it adds harm, burden or interactions without benefit.
- Tools: NICE guidance on multimorbidity, the STOPP/START criteria for older people, anticholinergic burden scales, and local deprescribing guides.
- Monitor outcomes: blood pressure, HbA1c, symptoms, side effects and the person's own priorities.
- Refer to the prescriber when changes are needed, and agree how outcomes will be monitored and by whom.
D: pha-optimise-questions
K: Look at the whole list and the person's goals: keep what helps, stop what harms or burdens, and monitor outcomes.
!: Adding medicines to meet each condition's guideline without considering the total burden and interactions.
Q: Name the four principles of medicines optimisation. | Understand the person's experience; evidence-based choice; safety; part of routine practice.
Q: What are the STOPP/START criteria? | Tools to identify potentially inappropriate and omitted medicines in older people.
SUM: Medicines optimisation focuses on outcomes and the person's goals.
SUM: Polypharmacy is problematic when burden or harm outweighs benefit.
SRC: Royal Pharmaceutical Society, Medicines optimisation: helping patients to make the most of medicines | guidance | 2013 | https://www.rpharms.com/
SRC: NICE NG56, Multimorbidity: clinical assessment and management | guidance | 2016 | https://www.nice.org.uk/guidance/ng56
M1#pharmacy-u17-07-q1@1: Which describes problematic polypharmacy? | Medicines whose harms or burden outweigh benefits | Taking ten or more medicines regularly, whatever they are | Taking medicines from more than one prescriber | Taking both prescribed and over-the-counter medicines | Taking more than one medicine for the same condition | Many medicines can be appropriate; the problem is when burden exceeds benefit.
M2#pharmacy-u17-07-q2@2: What tool helps identify potentially inappropriate medicines in older people? | The STOPP/START criteria | The Wells score | The Glasgow Coma Scale | The FeverPAIN score | The Naranjo scale | STOPP/START lists inappropriate and omitted medicines in older adults.
M2#pharmacy-u17-07-q3@2: What should guide a medicines review for someone with multiple conditions? | Their goals and the overall balance of benefit and harm | Each condition's guideline, applied one by one | The cheapest available option for each medicine | Reducing the total number of tablets to a minimum | The preferences of each specialist involved | NICE NG56 emphasises the person's priorities and overall burden.

## Adherence and concordance
S: Many people don't take medicines as prescribed, for reasons that are often understandable. Finding out why, without judging, is the first step to helping, and the decision whether to take a medicine is the person's.
O: Distinguish intentional and unintentional non-adherence
O: Choose interventions to support adherence
T: Adherence | The extent to which a person's medicine-taking matches the agreed recommendations
T: Intentional non-adherence | Choosing not to take a medicine, often because of beliefs, concerns or side effects
H: Why people don't take medicines
- **Unintentional**: forgetting, practical problems (opening packs, swallowing, using inhalers), complex regimens, cost, or not understanding instructions.
- **Intentional**: concerns about side effects or dependence, doubts about need, preferring not to take medicines, or feeling well.
- Estimates suggest that between a third and a half of medicines for long-term conditions aren't taken as recommended.
D: pha-nonadherence
D: nurs-adherence-reasons
H: Supporting adherence
- Ask in a non-judgemental way ("Many people miss doses: how often does that happen for you?").
- Address the reason: simplify regimens, use reminders or apps, fix practical problems, explain the purpose, discuss concerns and side effects.
- Multi-compartment compliance aids (dosette boxes) help some people but not all, and have drawbacks; consider them only after assessment.
- Respect informed decisions not to take a medicine; record the discussion and inform the prescriber.
D: pha-mca-caution
K: Find out whether non-adherence is intentional or unintentional, then address the actual reason; respect informed choices.
!: Offering a compliance aid by default, when the real problem is a concern about side effects.
Q: Give an example of unintentional non-adherence. | Forgetting doses, or being unable to use an inhaler properly.
Q: Give an example of intentional non-adherence. | Stopping a medicine because of concerns about side effects.
SUM: Non-adherence is common and has intentional and unintentional causes.
SUM: Address the specific reason; respect informed decisions.
SRC: NICE CG76, Medicines adherence: involving patients in decisions about prescribed medicines and supporting adherence | guidance | 2009 | https://www.nice.org.uk/guidance/cg76
SRC: World Health Organization, Adherence to long-term therapies: evidence for action | secondary | 2003
M2#pharmacy-u17-08-q1@1: A person stopped their statin because they read it causes memory loss. What type of non-adherence is this? | Intentional | Unintentional | Accidental | Prescriber-led | Pharmacy-led | A deliberate decision based on concerns is intentional non-adherence.
M3#pharmacy-u17-08-q2@2: A person keeps forgetting their evening dose. What's the best first step? | Explore their routine and consider simplifying or reminders | Explain the risks of missing doses as firmly as possible | Stop the evening medicine to make the regimen simpler | Inform the GP that the person is not adherent | Supply a multi-compartment compliance aid straight away | Tailor the solution to the reason for missed doses.
M3#pharmacy-u17-08-q3@2: An informed adult decides not to take a recommended medicine. What should the pharmacist do? | Respect the decision, record it and inform the prescriber | Stop supplying all of their medicines until they agree | Keep explaining the benefits until they change their mind | Contact their family to help persuade them to take it | Continue dispensing it without recording the decision | Respecting autonomy while documenting and communicating is good practice.

## Structured medication reviews
S: A structured medication review (SMR) is a comprehensive, person-centred review of all of a person's medicines. In England, pharmacists in primary care networks prioritise people most likely to benefit.
O: Describe the purpose and process of a structured medication review
O: Identify who benefits most from an SMR
T: Structured medication review (SMR) | A comprehensive, shared decision-making review of all a person's medicines, their benefits, harms and the person's goals
T: Deprescribing | Planned stopping or reducing of medicines where harms or burden outweigh benefits
H: Who to prioritise
- People in care homes; people with complex polypharmacy (for example ten or more medicines); people on medicines linked to harm (such as opioids, anticholinergics or sedatives); people with frailty; and those at risk of medicines-related problems.
D: pha-smr-who
H: The process
- Prepare: gather records, test results and previous decisions.
- Talk with the person (and carer): what matters to them, how they take their medicines, any problems.
- Review each medicine: indication, effectiveness, safety, interactions, burden, and whether it's still needed.
- Agree changes with the person through shared decision-making; plan deprescribing gradually where needed.
- Record the plan, communicate it, and follow up.
- Use local and national guidance (for example NICE NG56 and local deprescribing guides), and refer to specialists for medicines outside your competence.
- Agree how and when the effect of each change will be monitored.
D: pha-smr-steps
K: An SMR reviews every medicine with the person, focused on their goals, and leads to agreed, recorded changes with follow-up.
!: Stopping several medicines at once without a plan, making it impossible to tell which change caused a problem.
Q: Name two groups prioritised for SMRs. | For example care home residents and people with complex polypharmacy.
Q: What is deprescribing? | Planned stopping or reducing of medicines whose harms or burden outweigh benefits.
SUM: SMRs are comprehensive, person-centred reviews of all medicines.
SUM: Changes are agreed, planned, recorded and followed up.
SRC: NHS England, Structured medication reviews and medicines optimisation: guidance | guidance | 2020 | https://www.england.nhs.uk/primary-care/pharmacy/
SRC: Scottish Government, Polypharmacy guidance: realistic prescribing | guidance | 2018 | https://www.therapeutics.scot.nhs.uk/polypharmacy/
M1#pharmacy-u17-09-q1@1: What is a structured medication review? | A comprehensive review of all a person's medicines with them | A clinical check of one new prescription before dispensing | A review of the person's notes without them being present | A check of their repeat list for items not ordered | A review focused only on medicines added in hospital | SMRs cover every medicine and the person's goals.
M2#pharmacy-u17-09-q2@2: Why plan deprescribing gradually? | To spot which change causes a problem and avoid withdrawal | To use up existing stock before the medicine is stopped | Because the law requires one change every three months | Because the BNF requires gradual reduction of all medicines | To keep the person on the same number of medicines for longer | Gradual, monitored changes are safer and clearer.
M2#pharmacy-u17-09-q3@1: Which person is most likely to benefit from an SMR? | A care home resident on twelve medicines | A healthy adult on one antibiotic course | A child with a single cream | A person on no medicines | A traveller needing vaccines | People with complex polypharmacy are prioritised.

## Shared decision-making
S: Shared decision-making means the person and the professional decide together, using the evidence about benefits and harms and the person's own values. It's now expected in NHS care and is central to prescribing and medication reviews.
O: Describe the steps of shared decision-making
O: Communicate risks and benefits in a way people can use
T: Decision aid | A tool presenting options, benefits and harms in an accessible way to support a decision
T: Absolute risk | The actual chance of an event in a group over a period, such as 4 in 100 over 10 years
H: The steps
- Explain that there's a choice, including the option of doing nothing.
- Describe the options and their benefits and harms in plain language.
- Explore what matters to the person: their values, preferences and concerns.
- Decide together, or agree to take time, and record the decision.
- NICE recommends approaches such as BRAN: Benefits, Risks, Alternatives, and what if I do Nothing?
D: pha-bran
D: med-sdm-talk
H: Communicating risk
- Use absolute risks and natural frequencies ("of 100 people like you, about 4 will…") rather than relative risks alone.
- Use the same denominator for comparisons, and pictures (icon arrays) where helpful.
- NICE patient decision aids exist for several medicines decisions (for example statins for primary prevention).
D: pha-risk-framing
D: med-risk-three-ways
K: Offer real choices, explain benefits and harms in absolute terms, explore what matters to the person, and decide together.
!: Saying a medicine "halves your risk" without giving the absolute numbers the person needs to decide.
Q: What does BRAN stand for? | Benefits, Risks, Alternatives, and what if I do Nothing?
Q: Why use absolute risks? | They show the real size of a benefit or harm, which relative risks can exaggerate.
SUM: Shared decision-making combines evidence with the person's values.
SUM: Communicate risks in absolute numbers and natural frequencies.
SRC: NICE NG197, Shared decision making | guidance | 2021 | https://www.nice.org.uk/guidance/ng197
SRC: NICE, Patient decision aid: statins for the prevention of cardiovascular disease | guidance | 2023 | https://www.nice.org.uk/guidance/ng238
M1#pharmacy-u17-10-q1@2: Which is the clearest way to describe a risk? | "About 4 in every 100 people like you" | "It doubles your risk of this happening" | "It's a significant but manageable risk" | "The risk is low for most people" | "It's a 300% relative increase in risk" | Natural frequencies in absolute terms are easiest to understand.
M2#pharmacy-u17-10-q2@1: What does the "N" in BRAN prompt? | What if I do nothing? | What's the new dose? | Who is the nurse? | What's the NHS cost? | What are the next steps? | Doing nothing is always an option to consider.
M2#pharmacy-u17-10-q3@2: When is a decision "shared"? | When options, evidence and the person's values are discussed together | When the prescriber decides and then explains the decision clearly | When the person decides alone after reading a leaflet about it | When a relative and the prescriber agree on the person's behalf | When the national guideline sets out the single best option | Both the evidence and the person's preferences shape the choice.

## Counselling on medicines
S: Good counselling helps people take medicines safely and effectively, and know what to do if something goes wrong. It's tailored to the medicine, the person and whether it's new or continuing.
O: Plan and deliver effective medicines counselling
O: Identify key counselling points for high-risk medicines
T: Counselling | Giving information and advice to help a person use a medicine safely and effectively
T: High-risk medicine | A medicine with a heightened risk of significant harm when used in error, such as anticoagulants, insulin, opioids and methotrexate
H: What to cover
- What the medicine is for and how it will help; how and when to take it; how long for.
- Common side effects and what to do about them; serious effects to report urgently.
- Interactions, including over-the-counter and herbal products and alcohol.
- Monitoring needed, and storage.
- What to do if a dose is missed.
D: pha-counsel-cover
H: High-risk medicines
- **Anticoagulants**: bleeding signs, interactions, anticoagulant alert card.
- **Methotrexate**: once weekly, blood monitoring, symptoms of infection or bone marrow suppression.
- **Insulin**: hypoglycaemia recognition and treatment, sick-day rules, injection technique.
- **Opioids**: constipation, drowsiness and driving, dependence, safe storage.
- **Lithium**: levels, toxicity signs, fluid and salt intake, interactions (NSAIDs, ACE inhibitors, diuretics).
- Use teach-back and give written information to support what you say.
D: pha-counsel-highrisk
K: Cover purpose, use, side effects, red flags, interactions, monitoring and missed doses; check understanding with teach-back.
!: Overloading the person with every possible side effect, so they miss the few that need urgent action.
Q: Name three high-risk medicines that need specific counselling. | For example warfarin, methotrexate and insulin (also opioids and lithium).
Q: What should every counselling session include? | How to take it, what to expect, red flags, and what to do if a dose is missed.
SUM: Tailor counselling to the medicine and the person.
SUM: High-risk medicines need specific counselling and teach-back.
SRC: Royal Pharmaceutical Society, Medicines, Ethics and Practice: counselling | guidance | 2025
SRC: Joint Formulary Committee, British National Formulary: guidance on patient counselling | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u17-11-q1@1: Which should be covered when counselling on a new medicine? | What to do if a dose is missed | The pharmacy's profit margin | The prescriber's qualifications | The manufacturer's history | The medicine's patent status | Missed-dose advice is part of safe use: people need to know whether to take it late, skip it, or seek advice.
M2#pharmacy-u17-11-q2@2: Which counselling point matters most for lithium? | Report signs of toxicity such as tremor, confusion or diarrhoea | Take it with food to reduce nausea and stomach upset | Have the lithium level checked once a year at least | Avoid drinking too much fluid while taking lithium | Stop it once their mood has been stable for a month | Lithium has a narrow therapeutic index; toxicity signs need urgent action.
M2#pharmacy-u17-11-q3@1: Why prioritise a few key side effects in counselling? | So the person remembers the ones needing urgent action | Because most side effects are too rare to mention | Because the leaflet covers the rest in enough detail | To keep consultations short when the pharmacy is busy | To avoid worrying the person about rare side effects | Overloading reduces recall of what matters most.

## Responding to symptoms
S: People often ask pharmacy teams for help with symptoms. A structured consultation identifies what's wrong, whether it's safe to treat, and when to refer, quickly and safely.
O: Use structured questioning to assess symptoms
O: Recognise red flags that need referral
T: WWHAM | Who is it for? What are the symptoms? How long? Action taken? Medicines taken?
T: Red flag | A symptom or sign suggesting a serious condition that needs prompt medical assessment
H: Structured questioning
- **WWHAM**: who, what, how long, action, medicines.
- **ASMETHOD**: age and appearance, self or someone else, medicines, extra medicines, time persisting, history, other symptoms, danger symptoms.
- Ask about other conditions, pregnancy and allergies, and look at the person where possible.
D: pha-wwham
H: Red flags (examples)
- Unexplained weight loss; blood in vomit, stools, urine or sputum; difficulty swallowing.
- Severe or worsening pain; chest pain; breathlessness.
- Symptoms persisting longer than expected, or failing to respond to treatment.
- Symptoms in very young children, frail older people, pregnancy, or people with serious conditions.
- Decide: treat and advise, refer (routine, urgent or emergency), or both; safety-net with clear advice on when to return or seek help.
- Record what you advised and supplied, or the referral made, in the person's record.
D: pha-symptom-flags
K: Use WWHAM or ASMETHOD, look for red flags, and decide to treat, refer or both, always with safety-netting.
!: Supplying a product for indigestion to someone over 55 with weight loss without asking about red flags.
Q: What does WWHAM stand for? | Who, What symptoms, How long, Action taken, Medicines.
Q: Give three general red flags. | For example unexplained weight loss, blood loss, and difficulty swallowing.
SUM: Structured questioning supports safe decisions.
SUM: Red flags mean referral; safety-net every consultation.
SRC: Rutter P, Community Pharmacy: Symptoms, Diagnosis and Treatment, 5th edition, Elsevier | secondary | 2021
SRC: NICE NG12, Suspected cancer: recognition and referral | guidance | 2015 | https://www.nice.org.uk/guidance/ng12
M1#pharmacy-u17-12-q1@1: What does the "H" in WWHAM stand for? | How long have the symptoms been present? | History of any allergies to medicines? | How old is the person with the symptoms? | Have they had any hospital admissions? | Have they any other health conditions? | WWHAM: Who, What, How long, Action, Medicines.
M2#pharmacy-u17-12-q2@2: A 60-year-old wants an indigestion remedy and mentions weight loss. What should you do? | Refer for prompt medical assessment | Supply an antacid | Supply a PPI | Advise smaller meals only | Suggest coming back in a month | Weight loss with dyspepsia at this age is a red flag.
M2#pharmacy-u17-12-q3@1: What is safety-netting? | Telling the person when and where to seek help if things change | Recommending a second product in case the first doesn't work | Recording the consultation in the pharmacy's patient record | Asking the person to return for a review in a week's time | Checking the person's identity before supplying any medicine | Safety-netting protects people if the assessment was wrong or things worsen.

## Minor illness and referral
S: Many minor illnesses can be managed with self-care and over-the-counter treatment, freeing GP and emergency capacity. Knowing what's safe to manage, and when to refer and how urgently, is the skill.
O: Manage common minor illnesses with self-care and OTC treatment
O: Decide the right urgency and route for referral
T: Self-care | Actions people take to manage minor illness, such as rest, fluids and simple remedies
T: Referral urgency | Whether a person needs emergency (999 or A&E), urgent (same day) or routine (GP appointment) assessment
H: Managing minor illness
- Common conditions: colds and flu-like illness, coughs, sore throat, hay fever, indigestion, constipation and diarrhoea, headaches, skin conditions, minor injuries.
- Many are self-limiting: explain the expected course (for example a cough can last about three weeks) and how to relieve symptoms.
- Check suitability of OTC products: age, pregnancy, other conditions and medicines (for example decongestants in hypertension).
D: pha-minor-otc-check
H: Referral
- **Emergency** (call 999 or go to A&E): for example chest pain, signs of stroke, anaphylaxis, severe breathing difficulty, sepsis signs.
- **Urgent** (same day: GP, NHS 111 or urgent care): for example suspected infection needing assessment, worsening symptoms.
- **Routine**: persistent symptoms without red flags.
- Give the person clear information about where to go and why, and with consent share details with the service.
D: pha-referral-urgency
K: Manage self-limiting illness with self-care and suitable OTC products; refer at the right urgency, clearly explained.
!: Recommending a decongestant to someone with uncontrolled hypertension without checking their medical history.
Q: Give two examples of conditions needing an emergency response. | For example chest pain and signs of stroke (also anaphylaxis, severe breathlessness).
Q: Why explain the expected course of a self-limiting illness? | So people know what's normal and when to seek help.
SUM: Many minor illnesses are self-limiting and suitable for self-care.
SUM: Match the referral route to the urgency.
SRC: NICE NG120, Cough (acute): antimicrobial prescribing | guidance | 2019 | https://www.nice.org.uk/guidance/ng120
SRC: NHS England, Community Pharmacist Consultation Service and minor illness referral: service specification | guidance | 2024 | https://www.england.nhs.uk/
M1#pharmacy-u17-13-q1@2: Someone describes crushing chest pain spreading to the arm. What's the right response? | Call 999 | Book a routine GP appointment | Suggest an antacid | Advise rest at home | Suggest NHS 111 tomorrow | Possible heart attack symptoms need an emergency response.
M2#pharmacy-u17-13-q2@1: Which OTC medicine needs care in uncontrolled hypertension? | Pseudoephedrine | Paracetamol | Simple linctus | Cetirizine | Saline nasal spray | Sympathomimetic decongestants such as pseudoephedrine can raise blood pressure; the BNF advises caution or avoidance.
M2#pharmacy-u17-13-q3@2: How long can an acute cough typically last? | About three weeks | One day | Six months | It always clears in 48 hours | One year | NICE notes acute cough often lasts around three weeks.

## Pharmacy First and common clinical conditions
S: In England, the Pharmacy First service lets community pharmacists assess and treat seven common conditions, including supplying some prescription-only medicines under patient group directions. Similar services run in the other nations.
O: Describe the scope of Pharmacy First in England and equivalent services elsewhere
O: Apply clinical pathways and PGD criteria safely
T: Clinical pathway | The structured assessment and decision steps a pharmacist follows for a condition in the service
T: Gateway point | The criteria in a pathway a person must meet to enter it
H: Pharmacy First in England (since 2024)
- Seven conditions, each with age limits: uncomplicated urinary tract infection (women aged 16 to 64), acute sore throat (aged 5 and over), acute sinusitis (12 and over), acute otitis media (1 to 17), infected insect bites (1 and over), impetigo (1 and over) and shingles (18 and over).
- Pharmacists follow the national clinical pathways and supply medicines (including some POMs) under the service's PGDs where criteria are met.
- The service also includes minor illness consultations and urgent repeat medicine supplies referred from NHS 111, GP practices and urgent care.
D: pha-pf-ages
H: Using pathways safely
- Check the gateway criteria and exclusions; use scoring tools where specified (for example FeverPAIN for sore throat).
- Refer when the pathway says so: red flags, exclusions, or failure to improve.
- Record the consultation and notify the GP as the service requires.
- Scotland (NHS Pharmacy First Scotland), Wales (the Clinical Community Pharmacy Service) and Northern Ireland run their own services with different scopes.
D: pha-pf-pathway
K: Pharmacy First covers seven conditions with age limits, national pathways and PGDs; follow gateway criteria, refer when indicated, and record.
!: Supplying under a Pharmacy First PGD to someone outside the age range or with an exclusion, because the condition seems straightforward.
Q: Name four of the seven Pharmacy First conditions in England. | For example UTI, sore throat, sinusitis and impetigo (also otitis media, insect bites, shingles).
Q: Which scoring tool is used for sore throat? | FeverPAIN.
SUM: Pharmacy First lets pharmacists treat seven conditions under PGDs.
SUM: Follow pathways, gateway criteria and exclusions; refer when indicated.
SRC: NHS England, Pharmacy First service: specification and clinical pathways | guidance | 2024 | https://www.england.nhs.uk/primary-care/pharmacy/pharmacy-services/pharmacy-first/
SRC: NICE NG84, Sore throat (acute): antimicrobial prescribing | guidance | 2018 | https://www.nice.org.uk/guidance/ng84
M1#pharmacy-u17-14-q1@1: Which condition is included in Pharmacy First in England? | Impetigo | Asthma attack | Chest pain | Depression | Hypertension | Impetigo (in people aged 1 and over) is one of the seven Pharmacy First conditions in England.
M2#pharmacy-u17-14-q2@2: Who is eligible for the uncomplicated UTI pathway? | Women aged 16 to 64 | Men of any age | Children under 5 | Women over 65 only | Anyone with a urinary catheter | The pathway is for women aged 16 to 64 without exclusions.
M3#pharmacy-u17-14-q3@2: A 70-year-old woman has UTI symptoms. What applies under Pharmacy First? | She's outside the pathway's age range, so refer | Supply under the PGD as normal for her symptoms | Supply a three-day course as for younger women | Advise cranberry products and fluids instead | Supply if she pays for a private consultation | The pathway covers women aged 16 to 64; others need referral.

## New Medicine Service and discharge services
S: Two of the most effective community pharmacy services in England support people at moments of high risk: starting a new medicine, and leaving hospital. Both reduce problems and improve adherence.
O: Describe the New Medicine Service and its stages
O: Describe the Discharge Medicines Service and its purpose
T: New Medicine Service (NMS) | An advanced service in England supporting people newly prescribed a medicine for specified long-term conditions
T: Discharge Medicines Service (DMS) | An essential service in England in which hospitals refer people to community pharmacy after discharge
H: The New Medicine Service
- For people starting a new medicine for specified long-term conditions (the list has expanded over time; check the current specification).
- Three stages: engagement when the medicine is first supplied; an intervention consultation after about one to two weeks; a follow-up a few weeks later.
- Focuses on problems, side effects, understanding and adherence, with referral to the prescriber where needed.
- Evaluations showed improved adherence and good value for the NHS.
D: pha-nms-stages
H: The Discharge Medicines Service
- Hospitals refer people likely to benefit (for example those with changed medicines) to their community pharmacy on discharge.
- The pharmacy checks the discharge information against what's prescribed in the community, resolves discrepancies with the GP, and talks to the person about their medicines.
- In Scotland, Wales and Northern Ireland, similar transfer-of-care arrangements exist under different names.
D: pha-dms-flow
K: NMS supports people starting new long-term medicines in three stages; DMS checks and explains medicines after hospital discharge.
!: Dispensing the next community prescription after discharge without checking it against the hospital's changes.
Q: What are the three stages of the NMS? | Engagement, intervention and follow-up.
Q: What does the DMS aim to prevent? | Errors and confusion about medicines after hospital discharge.
SUM: NMS improves adherence for new long-term medicines.
SUM: DMS reconciles and explains medicines after discharge.
SRC: NHS England, New Medicine Service: service specification | guidance | 2025 | https://www.england.nhs.uk/primary-care/pharmacy/
SRC: NHS England, Discharge Medicines Service: guidance | guidance | 2021 | https://www.england.nhs.uk/primary-care/pharmacy/
M1#pharmacy-u17-15-q1@2: What triggers a Discharge Medicines Service referral? | A hospital referring someone on discharge | A GP practice referring after a review | A person asking for a medicines review | A new prescription for a high-risk drug | A care home requesting a medicines audit | Hospitals refer people who will benefit after discharge.
M2#pharmacy-u17-15-q2@1: When does the NMS intervention consultation usually take place? | One to two weeks after starting | On the same day | After six months | Only if the patient complains | Before the medicine is prescribed | The intervention follows early use to catch problems.
M2#pharmacy-u17-15-q3@2: What's the main aim of the NMS? | Support adherence and resolve early problems | Increase the number of items dispensed | Replace GP reviews | Reduce stock costs | Provide free medicines | NMS improves early adherence and catches problems.

## Hospital clinical pharmacy
S: Hospital pharmacists work on wards and in specialist teams, making sure inpatients' medicines are safe and effective from admission to discharge. The role includes clinical review, advice, prescribing and leading medicines safety.
O: Describe the roles of pharmacists on hospital wards
O: Explain how hospital pharmacy prevents medicines harm
T: Ward pharmacist | A pharmacist who reviews inpatients' medicines and advises the clinical team
T: Antimicrobial stewardship | Coordinated actions to use antimicrobials appropriately, improving outcomes and reducing resistance
H: Ward-based roles
- Medicines reconciliation on admission; daily review of charts for dose, interactions, renal function and monitoring.
- Therapeutic drug monitoring (for example gentamicin and vancomycin levels).
- Antimicrobial stewardship: reviewing indications, route switches from IV to oral, and durations.
- Advice on administration (for example via feeding tubes) and injectable medicines.
- Discharge planning, counselling and communication with community services.
D: pha-ward-roles
D: med-tdm-drugs
H: Specialist and system roles
- Specialist pharmacists in critical care, oncology, paediatrics, mental health, renal and others.
- Aseptic services, clinical trials, medicines information and formulary management.
- Pharmacist prescribers increasingly manage medicines directly within their scope.
D: pha-hospital-services
K: Hospital pharmacists reconcile, review, monitor and advise on inpatients' medicines, lead stewardship, and prepare people for discharge.
!: Overlooking an IV antibiotic that could be switched to oral, prolonging line use and stay.
Q: What is antimicrobial stewardship? | Coordinated action to use antimicrobials appropriately, improving outcomes and reducing resistance.
Q: Name two drugs commonly needing level monitoring in hospital. | For example gentamicin and vancomycin.
SUM: Ward pharmacists reconcile, review and monitor medicines.
SUM: Hospital pharmacy leads stewardship and supports safe discharge.
SRC: Royal Pharmaceutical Society, Professional standards for hospital pharmacy services | standard | 2017 | https://www.rpharms.com/
SRC: UK Health Security Agency, Start smart then focus: antimicrobial stewardship toolkit for inpatient care | guidance | 2023 | https://www.gov.uk/government/publications/antimicrobial-stewardship-start-smart-then-focus
M1#pharmacy-u17-16-q1@2: Which is part of antimicrobial stewardship on a ward? | Reviewing whether IV antibiotics can switch to oral | Increasing all antibiotic doses | Using broad-spectrum antibiotics first always | Avoiding cultures | Extending every course | IV to oral switch is a key stewardship action.
M2#pharmacy-u17-16-q2@1: Which activity does a ward pharmacist do on admission? | Medicines reconciliation | Prescribing all new medicines | Writing the discharge letter | Taking blood samples for levels | Ordering imaging and scans | Reconciliation is a core pharmacy admission task.
M2#pharmacy-u17-16-q3@2: Why do pharmacists review renal function on ward rounds? | Many drug doses depend on it | It's only needed for children | It affects ward staffing | It's required for every GSL medicine | It has no effect on drugs | Doses of renally cleared drugs need adjusting as kidney function changes.

## Transfers of care
S: Moving between hospital, home, care homes and community services is when medicines errors and confusion are most likely. Good communication and checking at each transfer prevents harm.
O: Identify the risks to medicines safety at transfers of care
O: Describe how pharmacy teams make transfers safer
T: Transfer of care | A move of responsibility for a person's care between settings or teams
T: Discharge summary | The document sent from hospital to the GP (and often the community pharmacy) describing treatment and medicines changes
H: Risks
- Changes not communicated or not explained: started, stopped and changed medicines.
- Old supplies at home that conflict with new instructions.
- Delays in prescriptions or supplies after discharge, especially for critical medicines.
- Compliance aids that need re-filling with new regimens.
D: pha-transfer-risks
H: Making transfers safer
- A complete discharge summary listing all changes with reasons, sent promptly.
- Discharge referrals to community pharmacy (for example the Discharge Medicines Service in England).
- Reconciling the first community prescription against the discharge summary.
- Counselling the person and carers, and asking them to return medicines that have been stopped.
- In care homes: clear communication of changes to the home and the GP practice.
- When someone moves into a care home, the home, GP and pharmacy should agree one up-to-date list and how changes will be communicated.
D: pha-safer-transfer
D: nurs-discharge-meds
K: Communicate every change with its reason, reconcile at each step, and help the person understand and remove old supplies.
!: Leaving a stopped medicine in the person's home, where they may continue taking it alongside its replacement.
Q: What should a discharge summary include about medicines? | All changes (started, stopped, changed) with reasons.
Q: Why ask people to return stopped medicines? | So they don't continue them by mistake alongside new ones.
SUM: Transfers of care are high-risk for medicines errors.
SUM: Communication, reconciliation and counselling make them safer.
SRC: Royal Pharmaceutical Society, Keeping patients safe when they transfer between care providers: getting the medicines right | guidance | 2012 | https://www.rpharms.com/
SRC: NICE NG5, Medicines optimisation: medicines-related communication systems when patients move from one care setting to another | guidance | 2015 | https://www.nice.org.uk/guidance/ng5
M1#pharmacy-u17-17-q1@1: What should a discharge summary say about medicines changes? | What changed and why | Only the new medicines | Only the cost | Nothing about stopped medicines | Only the dosage forms | Reasons help the next clinician continue care safely.
M3#pharmacy-u17-17-q2@2: A person discharged on apixaban still has warfarin at home. What's the risk? | Taking both and bleeding | No risk, as they're the same | Warfarin will stop working | Apixaban needs warfarin to work | The INR will fall to zero | Duplicate anticoagulation causes serious bleeding risk.
M2#pharmacy-u17-17-q3@1: Which step helps after discharge in England? | A Discharge Medicines Service referral | Restarting all old medicines | Waiting for problems to appear | Removing the discharge letter | Dispensing from the old list | DMS checks and explains changes in the community.
`;
