// School 10: Central Nervous System and Mental Health Therapeutics. UK, as at 2026.
// Format: kit/course/notes.js. Standard: docs/CURRICULUM_CONTENT_STANDARD.md
// EDUCATION ONLY. Pathways summarise NICE guidance and MHRA safety advice, which change: check the current
// guideline, the BNF, the SPC and MHRA Drug Safety Update. Any dose is illustrative.
export default `
## Depression
S: Depression is common, disabling and treatable. Care is stepped by severity and the person's preference, combining psychological therapies, medicines and support, with attention to suicide risk.
O: Describe the stepped management of depression in adults
O: Explain how long antidepressants are continued and how they're monitored
T: Less severe depression | Depression with fewer or milder symptoms (formerly mild and subthreshold), as categorised by NICE
T: Behavioural activation | A psychological therapy helping people re-engage with meaningful activities
H: Management (NICE NG222)
- **Less severe depression**: guided self-help, group CBT or behavioural activation, exercise; antidepressants aren't routinely first line unless the person prefers them.
- **More severe depression**: a combination of an antidepressant and CBT, or either alone, by the person's choice.
- Antidepressants take 2 to 4 weeks to begin working; review early (within about 1 week for people under 25 or at higher risk of suicide, otherwise within 2 to 4 weeks).
- Continue for at least 6 months after remission (longer, for example 2 years, if at high risk of relapse).
D: pha-antidep-timeline
D: med-depression-severity
H: Safety
- Ask about suicidal thoughts; risk can rise early in treatment, especially in young people.
- Limit quantities and choose safer drugs in overdose where risk is high (avoid tricyclics).
- Refer urgently if there's immediate risk of harm.
D: pha-depression-overdose
K: Step care by severity and choice; review antidepressants early, continue at least 6 months after remission, and ask about suicide risk.
!: Stopping an antidepressant as soon as the person feels better, increasing the risk of relapse.
Q: How long should an antidepressant usually continue after remission? | At least 6 months.
Q: When should a person under 25 be reviewed after starting an antidepressant? | Within about 1 week.
SUM: Depression care is stepped by severity and preference.
SUM: Monitor early, continue after remission, and assess suicide risk.
SRC: NICE NG222, Depression in adults: treatment and management | guidance | 2022 | https://www.nice.org.uk/guidance/ng222
SRC: Joint Formulary Committee, British National Formulary: antidepressant drugs | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u10-01-q1@1: How soon do antidepressants usually start to work? | Within 2 to 4 weeks | Within a few hours | After 6 months | Only after a year | Immediately on the first dose | Benefit builds over weeks, so early review supports adherence.
M2#pharmacy-u10-01-q2@2: A 22-year-old starts sertraline. When should they be reviewed? | Within about 1 week | After 3 months | Only if they ask | After 1 year | Never, if no problems | Young people are reviewed early because suicide risk can rise at the start.
M2#pharmacy-u10-01-q3@1: Which first-line option suits less severe depression for most people? | Guided self-help or behavioural activation | An SSRI started at a high initial dose | A tricyclic antidepressant at night | Lithium as an augmenting drug alone | Long-term psychodynamic therapy | NICE NG222 favours psychological interventions first for less severe depression.
Q: What is less severe depression in NICE terms? | Depression with fewer or milder symptoms, covering what was formerly called mild and subthreshold depression.
Q: What is behavioural activation? | A psychological therapy helping people re-engage with meaningful activities.
Q: Are antidepressants routinely first line for less severe depression? | No, unless the person prefers them.
Q: What treatment is offered for more severe depression? | An antidepressant combined with CBT, or either alone, by the person's choice.
Q: When should most adults be reviewed after starting an antidepressant? | Within 2 to 4 weeks, or about 1 week if under 25 or at higher suicide risk.
Q: How long should antidepressants continue after remission if relapse risk is high? | Longer, for example 2 years.
Q: When can suicide risk rise with antidepressant treatment? | Early in treatment, especially in young people.
Q: How can overdose risk be reduced when prescribing antidepressants for someone at high risk? | Limit quantities and choose drugs safer in overdose, avoiding tricyclics.
Q: What should happen if someone with depression is at immediate risk of harm? | Refer urgently.
Q: Name three options for less severe depression. | Guided self-help, group CBT, behavioural activation and exercise.

## Antidepressants
S: Antidepressant classes differ in side effects, interactions and safety in overdose. Matching the drug to the person and managing switching and stopping well are central to good care.
O: Compare the main classes of antidepressants
O: Recognise and manage serotonin syndrome, hyponatraemia and discontinuation symptoms
T: Serotonin syndrome | A potentially serious reaction to excess serotonergic activity: agitation, tremor, clonus, sweating, fever
T: Discontinuation symptoms | Symptoms on stopping or reducing an antidepressant, such as dizziness, irritability and electric shock sensations
H: The classes
- **SSRIs** (sertraline, citalopram, fluoxetine): first line for most; GI upset, sexual dysfunction, bleeding risk, hyponatraemia (especially in older people). Citalopram and escitalopram have QT-related dose limits, lower in older people.
- **SNRIs** (venlafaxine, duloxetine): can raise blood pressure.
- **Mirtazapine**: sedation and weight gain; useful when sleep and appetite are poor.
- **Tricyclics** (amitriptyline): antimuscarinic effects and dangerous in overdose; low doses used for pain.
- **MAOIs**: dietary tyramine and many interactions; specialist use.
D: pha-antidep-classes
D: nurs-ssri-cautions
H: Safety
- **Serotonin syndrome**: with combinations (for example tramadol, triptans, St John's wort, linezolid, MAOIs); stop the cause and seek urgent care if severe.
- **Hyponatraemia**: confusion, drowsiness, falls in older people: check sodium.
- **Stopping**: reduce gradually over weeks or longer (NICE recommends tapering), particularly with paroxetine and venlafaxine; explain discontinuation symptoms.
- **Switching**: follow a structured switching guide to avoid interactions and gaps.
D: pha-serotonin-syndrome
D: med-antidepressant-safety
DRUG: Mirtazapine | Noradrenergic and specific serotonergic antidepressant (alpha-2 antagonist) | Depression, especially with poor sleep or appetite | Sedation, increased appetite and weight gain; rarely blood disorders | Take at night; report sore throat or fever; review weight; taper when stopping (check the BNF)
K: SSRIs first for most; know each class's harms; watch for serotonin syndrome and hyponatraemia; taper gradually when stopping.
!: Supplying tramadol to someone on an SSRI without considering serotonin syndrome and seizure risk.
Q: Name three features of serotonin syndrome. | For example agitation, tremor or clonus, and fever with sweating.
Q: Which group of people is most at risk of SSRI-induced hyponatraemia? | Older people.
SUM: Antidepressant classes differ in side effects and overdose safety.
SUM: Taper slowly, and watch for serotonin syndrome and hyponatraemia.
SRC: NICE NG222, Depression in adults: stopping antidepressants | guidance | 2022 | https://www.nice.org.uk/guidance/ng222
SRC: MHRA, Drug Safety Update: citalopram and escitalopram, QT interval prolongation | guidance | 2011-12 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u10-02-q1@1: Which antidepressant is most dangerous in overdose? | Amitriptyline | Sertraline | Mirtazapine | Citalopram at standard doses | Fluoxetine | Tricyclics cause arrhythmias and seizures in overdose.
M2#pharmacy-u10-02-q2@2: An 80-year-old on sertraline becomes confused and drowsy. What should be checked? | Serum sodium | Lithium level | INR | Thyroid function only | Vitamin D | SSRIs can cause hyponatraemia, especially in older people.
M3#pharmacy-u10-02-q3@1: How should an SSRI usually be stopped after long-term use? | Gradually tapered over weeks or longer | Stopped abruptly once mood is better | Halved once, then stopped a week later | Taken every other day for a week, then stopped | Switched to St John's wort to cover withdrawal | NICE recommends gradual tapering to reduce discontinuation symptoms.
Q: Name three SSRIs. | Sertraline, citalopram and fluoxetine.
Q: Which SSRIs have QT-related dose limits? | Citalopram and escitalopram, with lower limits in older people.
Q: What effect can SNRIs have on blood pressure? | They can raise it.
Q: When is mirtazapine a useful choice? | When sleep and appetite are poor, as it causes sedation and weight gain.
Q: Why are low-dose tricyclics used outside depression? | For pain.
Q: What dietary issue applies to MAOIs? | Dietary tyramine, plus many drug interactions.
Q: Name three drugs that can cause serotonin syndrome with an SSRI. | Tramadol, triptans, St John's wort, linezolid and MAOIs.
Q: Which antidepressants especially need slow tapering? | Paroxetine and venlafaxine.
Q: What are discontinuation symptoms? | Symptoms on stopping or reducing an antidepressant, such as dizziness, irritability and electric shock sensations.
Q: What should someone on mirtazapine report? | A sore throat or fever, because of rare blood disorders.

## Anxiety disorders
S: Generalised anxiety disorder, panic disorder and related conditions are common. Psychological therapies are first line, with SSRIs as the main medicines; benzodiazepines have a very limited, short-term role.
O: Describe the stepped management of generalised anxiety and panic disorder
O: Explain the risks of benzodiazepines and pregabalin in anxiety
T: Generalised anxiety disorder (GAD) | Excessive, persistent worry about everyday matters, for at least several months
T: Stepped care | Offering the least intensive effective treatment first, stepping up if needed
H: Management (NICE CG113)
- Education and active monitoring; low-intensity psychological interventions; then high-intensity CBT or applied relaxation, or medicines.
- **Medicines**: an SSRI (sertraline is often first choice) or an SNRI; pregabalin if these aren't suitable.
- **Benzodiazepines** only short term (for example a few weeks) in a crisis, not for panic disorder, because of tolerance and dependence.
D: pha-anxiety-steps
D: med-anxiety-treatments
H: Safety
- SSRIs can briefly increase anxiety when started: warn the person and start low.
- **Pregabalin** is a Schedule 3 controlled drug with misuse and dependence risk; respiratory depression with opioids.
- Review long-term benzodiazepine users and support gradual reduction (NICE NG215).
- Refer people with severe symptoms, risk to self, or significant functional impairment to mental health services.
D: pha-anxiety-cautions
K: Psychological therapy first; SSRIs as the main medicines; benzodiazepines only very short term, and pregabalin with care.
!: Repeating benzodiazepine prescriptions for months for generalised anxiety without a plan to reduce.
Q: What is a first-choice medicine for GAD? | An SSRI such as sertraline.
Q: Why are benzodiazepines avoided long term? | Tolerance, dependence and withdrawal.
SUM: Anxiety care is stepped, with psychological therapy first.
SUM: SSRIs are the main medicines; avoid long-term benzodiazepines.
SRC: NICE CG113, Generalised anxiety disorder and panic disorder in adults: management | guidance | 2019 | https://www.nice.org.uk/guidance/cg113
SRC: NICE NG215, Medicines associated with dependence or withdrawal symptoms | guidance | 2022 | https://www.nice.org.uk/guidance/ng215
M2#pharmacy-u10-03-q1@1: Which is a first-line medicine for generalised anxiety disorder? | Sertraline | Diazepam long term | Zopiclone | Haloperidol | Promethazine | NICE recommends an SSRI, often sertraline.
M2#pharmacy-u10-03-q2@2: Why might someone feel more anxious in the first weeks of an SSRI? | SSRIs can briefly increase anxiety when started | The SSRI isn't absorbed well at first | It's a sign of serotonin syndrome | It means the dose is too low to work | It shows the SSRI is the wrong choice | SSRIs can briefly increase anxiety early on: warn people and start at a low dose.
M2#pharmacy-u10-03-q3@1: Which statement about pregabalin is correct? | It's a Schedule 3 controlled drug | It's sold on general sale | It has no misuse potential | It's safe with opioids in all doses | It's a benzodiazepine | Pregabalin was controlled in 2019 because of misuse and deaths.
Q: What is generalised anxiety disorder? | Excessive, persistent worry about everyday matters for at least several months.
Q: What is stepped care? | Offering the least intensive effective treatment first, stepping up if needed.
Q: Name two high-intensity psychological treatments for GAD. | CBT and applied relaxation.
Q: When is pregabalin used for GAD? | If SSRIs or SNRIs aren't suitable.
Q: Are benzodiazepines used for panic disorder? | No.
Q: How long can benzodiazepines be used in an anxiety crisis? | Only short term, for example a few weeks.
Q: What risk arises when pregabalin is taken with opioids? | Respiratory depression.
Q: How should SSRIs be started in anxiety? | At a low dose, warning the person anxiety may briefly increase.
Q: Which NICE guideline covers reducing long-term benzodiazepines? | NICE NG215.
Q: Who should be referred to mental health services with anxiety? | People with severe symptoms, risk to self or significant functional impairment.

## Bipolar disorder and lithium
S: Bipolar disorder involves episodes of mania or hypomania and depression. Lithium is the most effective long-term mood stabiliser but has a narrow therapeutic index, so monitoring and counselling are essential.
O: Describe the treatment of bipolar disorder
O: Monitor and counsel safely on lithium
T: Mood stabiliser | A medicine reducing the frequency and severity of mood episodes, such as lithium
T: Lithium toxicity | Harm from high lithium levels: coarse tremor, vomiting, diarrhoea, confusion, ataxia, and in severe cases seizures
H: Treatment (NICE CG185)
- **Acute mania**: an antipsychotic (such as olanzapine, quetiapine, risperidone or haloperidol); stop antidepressants.
- **Long term**: lithium first line; alternatives include valproate (with strict MHRA restrictions) and some antipsychotics.
- Valproate mustn't be used in women and girls who could become pregnant unless the Pregnancy Prevention Programme conditions are met, and isn't started in new patients under 55 unless two specialists agree (MHRA, 2024).
D: med-bipolar-safety
H: Lithium safety
- Levels about 12 hours after the dose; frequent checks after starting or changing the dose, then every 3 months in the first year, then at least every 6 months (more often in some people).
- Renal and thyroid function (and calcium) every 6 months; weight.
- Interactions raising levels: NSAIDs, ACE inhibitors and ARBs, diuretics (especially thiazides).
- Dehydration and low salt intake raise levels: keep fluid and salt intake steady.
- Prescribe by brand (preparations differ); patient information pack and record book.
D: pha-lithium-monitoring
D: pha-lithium-raisers
D: nurs-lithium-safety
DRUG: Lithium carbonate | Mood stabiliser (mechanism not fully understood) | Prophylaxis and treatment of bipolar disorder; augmentation in depression | Narrow therapeutic index; tremor, thirst, polyuria, weight gain, hypothyroidism, renal impairment; toxicity with dehydration or interactions | Levels 12 hours post-dose; renal, thyroid and calcium monitoring; avoid NSAIDs and check ACE inhibitors and diuretics; keep fluid and salt steady; prescribe by brand; record book (check the BNF)
K: Lithium: levels 12 hours post-dose, regular renal and thyroid tests, avoid interacting drugs and dehydration, and prescribe by brand.
!: Recommending ibuprofen for back pain to someone on lithium.
Q: When are lithium levels taken? | About 12 hours after the dose.
Q: Name three drugs that raise lithium levels. | For example NSAIDs, ACE inhibitors and thiazide diuretics.
SUM: Lithium is the most effective long-term treatment for bipolar disorder.
SUM: It needs careful monitoring, interaction checks and counselling.
SRC: NICE CG185, Bipolar disorder: assessment and management | guidance | 2020 | https://www.nice.org.uk/guidance/cg185
SRC: MHRA, Drug Safety Update: valproate, new safety and educational materials to support regulatory measures in men and women under 55 years | guidance | 2024-01 | https://www.gov.uk/drug-safety-update
M2#pharmacy-u10-04-q1@1: Which sign suggests lithium toxicity? | Coarse tremor with vomiting and confusion | A fine tremor with increased thirst | Weight gain and mild hypothyroidism | Dry skin and a metallic taste | Passing more urine than usual | Coarse tremor, GI upset and confusion suggest toxicity.
M2#pharmacy-u10-04-q2@2: Someone on lithium asks for ibuprofen. What's best? | Suggest paracetamol and avoid NSAIDs | Supply ibuprofen as usual | Supply naproxen instead | Supply ibuprofen gel in large amounts daily | Advise double fluids and supply ibuprofen | NSAIDs reduce lithium excretion and raise levels.
M3#pharmacy-u10-04-q3@2: What are the MHRA restrictions on starting valproate? | Not in new patients under 55 unless two specialists agree | Not in women under 55, but no restrictions apply to men | Not in anyone under 18, whatever the specialist advice | Only after a single specialist has signed a risk form | Only after a negative pregnancy test, in all patients | The 2024 MHRA measures restrict new starts in people under 55.
Q: What is a mood stabiliser? | A medicine reducing the frequency and severity of mood episodes, such as lithium.
Q: What is used to treat acute mania? | An antipsychotic such as olanzapine, quetiapine, risperidone or haloperidol.
Q: What happens to antidepressants in acute mania? | They are stopped.
Q: Under what condition can valproate be used in women and girls who could become pregnant? | Only if the Pregnancy Prevention Programme conditions are met.
Q: How often are lithium levels checked after the first year? | At least every 6 months, more often in some people.
Q: Which tests are done every 6 months on lithium? | Renal and thyroid function and calcium.
Q: How do dehydration and low salt intake affect lithium? | They raise lithium levels.
Q: Why prescribe lithium by brand? | Preparations differ.
Q: What do people starting lithium receive? | A patient information pack and record book.
Q: Name three symptoms of lithium toxicity. | Coarse tremor, vomiting, diarrhoea, confusion and ataxia, with seizures if severe.

## Schizophrenia and psychosis
S: Psychosis involves losing touch with reality through hallucinations, delusions or disordered thinking. Early treatment with antipsychotics, psychological therapy and support improves outcomes, and physical health needs active attention.
O: Describe the treatment of psychosis and schizophrenia
O: Explain clozapine use and monitoring
T: Treatment-resistant schizophrenia | Schizophrenia not responding to adequate trials of at least two antipsychotics
T: Clozapine | An antipsychotic for treatment-resistant schizophrenia that needs mandatory blood monitoring
H: Treatment (NICE CG178)
- Early intervention services; an antipsychotic chosen with the person, considering side effects; family intervention and CBT.
- **Clozapine** if at least two antipsychotics (including a second-generation one) haven't worked.
- People with severe mental illness die years earlier, mainly from cardiovascular disease: monitor and treat physical health.
D: med-psychosis-pathway
H: Clozapine
- Registration with a monitoring service; full blood counts weekly for 18 weeks, then fortnightly to a year, then monthly, because of neutropenia and agranulocytosis.
- Serious effects: myocarditis (early in treatment), severe constipation and bowel obstruction (can be fatal: screen and treat), seizures, hypersalivation, weight gain and diabetes.
- Levels rise when people stop smoking (CYP1A2); if doses are missed for more than 48 hours, re-titrate.
- Report sore throat, fever, constipation or chest pain promptly.
D: pha-clozapine-fbc
D: pha-clozapine-dangers
D: nurs-clozapine-safety
K: Antipsychotics with psychological and physical health support; clozapine for treatment resistance with mandatory blood monitoring and vigilance for constipation and myocarditis.
!: Ignoring constipation in someone on clozapine: it can progress to fatal bowel obstruction.
Q: When is clozapine used? | After at least two antipsychotics haven't worked.
Q: What happens if clozapine doses are missed for more than 48 hours? | It must be re-titrated from a low dose.
SUM: Treat psychosis early with antipsychotics and psychological therapy.
SUM: Clozapine needs blood monitoring and attention to constipation and myocarditis.
SRC: NICE CG178, Psychosis and schizophrenia in adults: prevention and management | guidance | 2014 | https://www.nice.org.uk/guidance/cg178
SRC: MHRA, Drug Safety Update: clozapine, reminder of potentially fatal risk of intestinal obstruction, faecal impaction and paralytic ileus | guidance | 2020-01 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u10-05-q1@2: Why is blood monitoring mandatory with clozapine? | Risk of neutropenia and agranulocytosis | To check plasma lithium levels as well | To monitor cholesterol and triglycerides | To check the INR is in range | To detect liver damage early on | Clozapine can cause severe falls in white cells.
M2#pharmacy-u10-05-q2@1: Which clozapine side effect can be fatal if missed? | Severe constipation leading to bowel obstruction | Excess salivation, especially at night | Sedation in the first weeks of treatment | Weight gain and increased appetite | Postural dizziness on standing up | The MHRA warns of fatal intestinal obstruction.
M2#pharmacy-u10-05-q3@2: A person stable on clozapine stops smoking. What's the risk? | Clozapine levels rise | Clozapine stops working | No change | Blood counts improve | They need a higher dose | Smoking induces CYP1A2; stopping raises clozapine levels.
Q: What is psychosis? | Losing touch with reality through hallucinations, delusions or disordered thinking.
Q: What is treatment-resistant schizophrenia? | Schizophrenia not responding to adequate trials of at least two antipsychotics.
Q: Which non-drug treatments are used in psychosis? | Family intervention and CBT, with early intervention services.
Q: Why does physical health need attention in severe mental illness? | People die years earlier, mainly from cardiovascular disease.
Q: How often are blood counts done on clozapine? | Weekly for 18 weeks, then fortnightly to a year, then monthly.
Q: When is myocarditis most likely with clozapine? | Early in treatment.
Q: Name three serious clozapine effects besides blood disorders. | Myocarditis, severe constipation, seizures, hypersalivation, and weight gain with diabetes.
Q: What must happen before someone can be given clozapine? | Registration with a monitoring service.
Q: Which symptoms should people on clozapine report promptly? | Sore throat, fever, constipation or chest pain.
Q: Why might clozapine levels rise after a change in smoking? | Stopping smoking removes CYP1A2 induction.

## Antipsychotics
S: Antipsychotics block dopamine D2 receptors and other receptors. Their effects on movement, metabolism, the heart and prolactin differ between drugs, which shapes choice and monitoring.
O: Compare first- and second-generation antipsychotics and their adverse effects
O: Apply physical health monitoring and safety advice
T: Extrapyramidal side effects (EPSEs) | Movement effects of dopamine blockade: dystonia, parkinsonism, akathisia and tardive dyskinesia
T: Neuroleptic malignant syndrome | A rare, life-threatening reaction with fever, rigidity, confusion and autonomic instability
H: Adverse effects
- **First-generation** (haloperidol): more EPSEs and raised prolactin.
- **Second-generation** (olanzapine, quetiapine, risperidone, aripiprazole): more metabolic effects (weight gain, diabetes, raised lipids), especially olanzapine; risperidone raises prolactin; aripiprazole is more metabolically neutral.
- Sedation, postural hypotension, QT prolongation (check the ECG where indicated), and antimuscarinic effects with some.
D: pha-antipsychotic-gens
D: nurs-antipsychotic-effects
H: Monitoring and safety
- Baseline and regular: weight and waist, blood pressure, glucose or HbA1c, lipids, and prolactin and ECG where indicated (for example at baseline and 3 months, then yearly).
- **Older people with dementia**: antipsychotics increase the risk of stroke and death: use only for severe distress or risk, at the lowest dose for the shortest time, with review.
- Depot (long-acting injectable) antipsychotics help adherence for some.
D: pha-antipsychotic-monitor
DRUG: Olanzapine | Second-generation antipsychotic (D2 and 5-HT2A antagonist, with other receptor actions) | Schizophrenia, mania, bipolar maintenance | Weight gain, diabetes, dyslipidaemia, sedation, antimuscarinic effects; levels fall with smoking | Monitor weight, glucose and lipids; counsel on diet and activity; review if smoking status changes (check the BNF)
K: Antipsychotics differ in EPSEs and metabolic effects; monitor weight, glucose, lipids, BP and ECG, and avoid in dementia unless essential.
!: Starting an antipsychotic for agitation in dementia without a review date and attempts at non-drug approaches.
Q: Which antipsychotic is most associated with weight gain? | Olanzapine (and clozapine).
Q: Why are antipsychotics risky in dementia? | They increase the risk of stroke and death.
SUM: First-generation drugs cause more EPSEs; second-generation more metabolic effects.
SUM: Regular physical health monitoring is essential.
SRC: Joint Formulary Committee, British National Formulary: antipsychotic drugs | guidance | 2026 | https://bnf.nice.org.uk/
SRC: Taylor DM, Barnes TRE, Young AH, The Maudsley Prescribing Guidelines in Psychiatry, 14th edition, Wiley-Blackwell | secondary | 2021
M1#pharmacy-u10-06-q1@1: Which antipsychotic is most likely to cause extrapyramidal side effects? | Haloperidol | Quetiapine | Aripiprazole | Clozapine | Olanzapine at low dose | First-generation antipsychotics cause more EPSEs.
M2#pharmacy-u10-06-q2@2: What monitoring is needed for olanzapine? | Weight, glucose and lipids | INR only | Lithium levels | Thyroid function only | Bone density only | Olanzapine has significant metabolic effects.
M2#pharmacy-u10-06-q3@1: Which features suggest neuroleptic malignant syndrome? | Fever, rigidity and confusion | Restlessness and inner tension | Shuffling gait and tremor | Weight gain and drowsiness | Twisting neck and eye spasms | Fever, rigidity and confusion suggest neuroleptic malignant syndrome, a medical emergency.
Q: What receptor do antipsychotics block? | Dopamine D2 receptors, among others.
Q: What are extrapyramidal side effects? | Movement effects of dopamine blockade: dystonia, parkinsonism, akathisia and tardive dyskinesia.
Q: Which second-generation antipsychotic raises prolactin? | Risperidone.
Q: Which antipsychotic is more metabolically neutral? | Aripiprazole.
Q: What is neuroleptic malignant syndrome? | A rare, life-threatening reaction with fever, rigidity, confusion and autonomic instability.
Q: What are the metabolic effects of second-generation antipsychotics? | Weight gain, diabetes and raised lipids.
Q: When are antipsychotics used in dementia? | Only for severe distress or risk, at the lowest dose for the shortest time, with review.
Q: How can depot antipsychotics help? | They help adherence for some people.
Q: What effect does smoking have on olanzapine levels? | Smoking lowers them.
Q: Name three other adverse effects of antipsychotics. | Sedation, postural hypotension, QT prolongation and antimuscarinic effects.

## Attention deficit hyperactivity disorder
S: ADHD affects attention, impulsivity and activity from childhood, often into adulthood. Medicines, mostly controlled drugs, work well alongside support, with monitoring of growth and the heart.
O: Describe the drug treatment of ADHD in children and adults
O: Apply monitoring and controlled drug requirements
T: Stimulant | An ADHD medicine increasing dopamine and noradrenaline, such as methylphenidate or lisdexamfetamine
T: Modified-release methylphenidate | Long-acting methylphenidate preparations, which differ in release profile and must be prescribed by brand
H: Treatment (NICE NG87)
- Diagnosis and initiation by specialists; environmental and behavioural support.
- **Children**: methylphenidate first line; lisdexamfetamine if not effective; atomoxetine or guanfacine as alternatives.
- **Adults**: lisdexamfetamine or methylphenidate first line.
- Methylphenidate and lisdexamfetamine are Schedule 2 controlled drugs: CD prescription and storage requirements apply.
D: pha-adhd-choice
H: Monitoring
- Height and weight in children (appetite suppression), heart rate and blood pressure, sleep and mood.
- Modified-release methylphenidate brands differ: prescribe and supply by brand.
- Supply problems have affected ADHD medicines in recent years: liaise with prescribers about alternatives rather than switching brands without review.
D: pha-adhd-monitor
K: Stimulants are effective; they're Schedule 2 CDs, need growth, heart rate and blood pressure monitoring, and MR methylphenidate is prescribed by brand.
!: Substituting one modified-release methylphenidate brand for another without the prescriber agreeing.
Q: Which schedule are methylphenidate and lisdexamfetamine? | Schedule 2.
Q: What should be monitored in children on stimulants? | Height, weight, heart rate and blood pressure.
SUM: ADHD medicines work best alongside support.
SUM: CD rules, brand prescribing and monitoring apply.
SRC: NICE NG87, Attention deficit hyperactivity disorder: diagnosis and management | guidance | 2019 | https://www.nice.org.uk/guidance/ng87
SRC: Joint Formulary Committee, British National Formulary: methylphenidate hydrochloride | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u10-07-q1@1: What is first-line medicine for ADHD in children? | Methylphenidate | Atomoxetine | Lisdexamfetamine | Guanfacine | Clonidine | NICE NG87 recommends methylphenidate first.
M2#pharmacy-u10-07-q2@2: Why must modified-release methylphenidate be prescribed by brand? | Release profiles differ between brands | Generic versions aren't licensed in the UK | Brands differ in their active ingredient | It's required only for adult patients | Brand names are needed for CD records | Different MR profiles change symptom control during the day.
M2#pharmacy-u10-07-q3@1: Which is monitored in children on stimulants? | Height and weight | Bone density | INR | Lithium levels | Hearing | Stimulants reduce appetite and can affect growth.
Q: How do stimulants work in ADHD? | They increase dopamine and noradrenaline.
Q: Who diagnoses ADHD and starts medicines? | Specialists.
Q: What is used in children if methylphenidate isn't effective? | Lisdexamfetamine.
Q: Name two non-stimulant ADHD medicines. | Atomoxetine and guanfacine.
Q: What is first line for ADHD in adults? | Lisdexamfetamine or methylphenidate.
Q: Why monitor growth in children on stimulants? | Stimulants suppress appetite and can affect growth.
Q: What should be monitored besides growth and the heart on ADHD medicines? | Sleep and mood.
Q: What should pharmacists do during ADHD medicine shortages? | Liaise with prescribers about alternatives rather than switching brands without review.
Q: Which legal requirements apply to methylphenidate supply? | Schedule 2 CD prescription and storage requirements.
Q: Besides medicines, what support helps ADHD? | Environmental and behavioural support.

## Dementia
S: Dementia causes progressive decline in memory and thinking. Medicines can modestly help some symptoms, but avoiding harmful medicines matters as much as adding new ones.
O: Describe medicines used in Alzheimer's disease
O: Identify medicines that worsen cognition and should be reviewed
T: Acetylcholinesterase inhibitor | A drug increasing acetylcholine, such as donepezil, used in mild to moderate Alzheimer's disease
T: Anticholinergic burden | The cumulative antimuscarinic effect of a person's medicines, linked to cognitive decline
H: Treatment (NICE NG97)
- **Donepezil, galantamine or rivastigmine** for mild to moderate Alzheimer's disease.
- **Memantine** for moderate disease where acetylcholinesterase inhibitors aren't tolerated, for severe disease, or added in moderate to severe disease.
- Cholinesterase inhibitors can cause nausea, vivid dreams, bradycardia and fainting: check pulse and ask about falls.
D: pha-dementia-drugs
D: med-dementia-care
H: Reducing harm
- Review anticholinergic medicines (some bladder drugs, sedating antihistamines, tricyclics) and sedatives, which worsen confusion.
- Antipsychotics only for severe distress or risk, with regular review (see the antipsychotics lesson).
- Support adherence with carers, simplified regimens and compliance aids where appropriate; consider capacity and best interests.
- Monitor for side effects of cholinesterase inhibitors (nausea, weight loss, sleep disturbance) and refer if they're not tolerated.
D: pha-anticholinergic-burden
K: Cholinesterase inhibitors or memantine can help Alzheimer's symptoms; reviewing anticholinergic and sedative burden protects cognition.
!: Adding oxybutynin for urinary incontinence in someone with dementia on donepezil.
Q: Which drugs are used in mild to moderate Alzheimer's disease? | Donepezil, galantamine or rivastigmine.
Q: What should be checked in someone on donepezil who has fainted? | Their pulse (bradycardia).
SUM: Medicines modestly help Alzheimer's symptoms.
SUM: Removing harmful medicines is as important as adding new ones.
SRC: NICE NG97, Dementia: assessment, management and support | guidance | 2018 | https://www.nice.org.uk/guidance/ng97
SRC: Joint Formulary Committee, British National Formulary: dementia | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u10-08-q1@1: Which drug is used for moderate to severe Alzheimer's disease? | Memantine | Levodopa | Lithium | Haloperidol long term | Amitriptyline | Memantine is an NMDA antagonist used in moderate to severe disease.
M2#pharmacy-u10-08-q2@2: Which side effect of donepezil needs checking if someone falls? | Bradycardia | High blood sugar | Hair loss | Hearing loss | Rash | Cholinesterase inhibitors increase vagal tone, which can slow the heart and cause fainting.
M2#pharmacy-u10-08-q3@1: Which medicine group worsens confusion in dementia? | Anticholinergics | Laxatives | Emollients | Vitamin D | Inhaled steroids | Antimuscarinic burden is linked to cognitive decline.
Q: What is dementia? | A progressive decline in memory and thinking.
Q: How do acetylcholinesterase inhibitors work? | They increase acetylcholine levels.
Q: What is anticholinergic burden? | The cumulative antimuscarinic effect of a person's medicines, linked to cognitive decline.
Q: When is memantine used instead of a cholinesterase inhibitor in moderate Alzheimer's? | When acetylcholinesterase inhibitors aren't tolerated.
Q: Name three adverse effects of cholinesterase inhibitors. | Nausea, vivid dreams, bradycardia, fainting, weight loss and sleep disturbance.
Q: Name three medicine types with anticholinergic effects to review in dementia. | Some bladder drugs, sedating antihistamines and tricyclics.
Q: Why is oxybutynin a poor choice in someone with dementia on donepezil? | Its anticholinergic effect worsens confusion and works against donepezil.
Q: How can adherence be supported in dementia? | With carers, simplified regimens and compliance aids where appropriate.
Q: What legal principles should be considered when managing medicines in dementia? | Capacity and best interests.
Q: Why is removing medicines important in dementia? | Anticholinergics and sedatives worsen confusion, so stopping them protects cognition.

## Insomnia
S: Insomnia is common and often linked to stress, health problems or habits. Cognitive behavioural therapy for insomnia works best; hypnotics are for short-term use only.
O: Describe the management of short-term and long-term insomnia
O: Advise on hypnotics and over-the-counter sleep aids
T: CBT for insomnia (CBT-I) | A structured psychological treatment for chronic insomnia, the first-line treatment
T: Z-drug | A non-benzodiazepine hypnotic such as zopiclone or zolpidem, a Schedule 4 controlled drug
H: Management (NICE CKS)
- Look for causes: pain, mood, breathing problems, caffeine, alcohol, medicines (for example some antidepressants, steroids and diuretics late in the day).
- Sleep hygiene and CBT-I for chronic insomnia.
- **Short-term hypnotics** (z-drugs) only for severe short-term insomnia, for a few days to 2 weeks at most, because of tolerance, dependence and falls.
- **Melatonin** (modified-release) is licensed for people aged 55 and over for short-term use.
- **Daridorexant**, an orexin receptor antagonist, is an option for long-term insomnia when CBT-I hasn't worked (NICE TA922).
D: pha-insomnia-options
H: Over-the-counter sleep aids
- Sedating antihistamines (such as promethazine or diphenhydramine) for occasional short-term use only; avoid in older people (confusion, falls, antimuscarinic effects) and when driving.
- Refer people with suspected sleep apnoea (snoring, daytime sleepiness) or other sleep disorders.
D: pha-otc-sleep
K: CBT-I first; hypnotics only short term; avoid sedating antihistamines in older people.
!: Selling diphenhydramine nightly to an 80-year-old with poor sleep.
Q: What is first-line treatment for chronic insomnia? | CBT for insomnia (CBT-I).
Q: How long should z-drugs usually be used? | A few days, and no more than about 2 weeks.
SUM: Treat causes and use CBT-I for chronic insomnia.
SUM: Hypnotics and sedating antihistamines are short term only.
SRC: NICE CKS, Insomnia | guidance | 2025 | https://cks.nice.org.uk/topics/insomnia/
SRC: NICE TA922, Daridorexant for treating long-term insomnia | guidance | 2023 | https://www.nice.org.uk/guidance/ta922
M1#pharmacy-u10-09-q1@1: What is first-line treatment for chronic insomnia? | CBT for insomnia | Zopiclone nightly | Diphenhydramine nightly | Alcohol at bedtime | Diazepam long term | CBT for insomnia has the best long-term evidence and no dependence risk.
M2#pharmacy-u10-09-q2@2: Why avoid sedating antihistamines in older people? | Confusion, falls and antimuscarinic effects | They don't cause drowsiness in older people | They raise blood pressure in older people | They raise blood glucose in older people | They interact with grapefruit juice | Older people are more sensitive to these effects.
M2#pharmacy-u10-09-q3@1: Which schedule are z-drugs such as zopiclone in? | Schedule 4 | Schedule 2 | Schedule 3 | Schedule 5 | Not controlled | Z-drugs are Schedule 4 (Part 1) controlled drugs.
Q: What is CBT-I? | A structured psychological treatment for chronic insomnia, and the first-line treatment.
Q: Name three medicines that may cause insomnia. | Some antidepressants, steroids and diuretics taken late in the day.
Q: Name two z-drugs. | Zopiclone and zolpidem.
Q: Why are hypnotics limited to short-term use? | Because of tolerance, dependence and falls.
Q: Who is modified-release melatonin licensed for? | People aged 55 and over, for short-term use.
Q: What is daridorexant? | An orexin receptor antagonist for long-term insomnia when CBT-I hasn't worked.
Q: Name two sedating antihistamines sold as sleep aids. | Promethazine and diphenhydramine.
Q: Which symptoms suggest sleep apnoea needing referral? | Snoring and daytime sleepiness.
Q: Name three causes of insomnia to look for. | Pain, mood, breathing problems, caffeine, alcohol and medicines.
Q: Why avoid sedating antihistamines when driving? | They cause drowsiness.

## Substance misuse and harm reduction
S: Pharmacies are central to treatment and harm reduction for people who use drugs or alcohol: supervised consumption of opioid substitution therapy, needle and syringe programmes, naloxone and alcohol support.
O: Describe opioid substitution therapy and the pharmacy's role
O: Describe harm reduction and alcohol-related pharmacy care
T: Opioid substitution therapy (OST) | Treatment of opioid dependence with methadone or buprenorphine
T: Supervised consumption | Taking a dose in the pharmacy under a pharmacist's supervision
H: Opioid substitution therapy
- Methadone (oral liquid) or buprenorphine (sublingual or long-acting injection), prescribed with psychosocial support.
- Instalment dispensing and supervised consumption reduce diversion and overdose; check identity and that the person isn't intoxicated before giving a dose.
- If doses are missed for several consecutive days (often 3), contact the prescriber before supplying, because tolerance falls.
- Methadone prolongs the QT interval and has many interactions.
D: pha-ost-missed
D: med-opioid-care
H: Harm reduction and alcohol
- Needle and syringe programmes, blood-borne virus testing, and take-home naloxone with training.
- Alcohol: brief advice (UK guideline: no more than 14 units a week, spread over several days); thiamine for people at risk of Wernicke's encephalopathy; chlordiazepoxide reducing regimens for withdrawal under medical supervision; acamprosate, naltrexone or disulfiram to prevent relapse.
- Treat people with respect: stigma deters people from care.
- OST doses are individual and set by the prescriber: see the BNF and local OST guidance.
D: pha-harm-reduction
D: med-withdrawal-timeline
DRUG: Methadone | Synthetic opioid (mu agonist) with a long half-life | Opioid dependence (oral liquid); severe pain | Respiratory depression, especially early in treatment or with other sedatives; QT prolongation; constipation; dependence | Supervised consumption as prescribed; contact the prescriber after missed doses; take-home naloxone; check interactions (CYP3A4 inducers and inhibitors, QT drugs) (check the BNF and local OST guidance)
K: Support OST with supervised consumption, identity and intoxication checks, and contact the prescriber after missed doses; offer naloxone and needle exchange.
!: Giving a methadone dose to someone who is clearly intoxicated, or who has missed several consecutive doses, without contacting the prescriber.
Q: Why contact the prescriber after several missed OST doses? | Tolerance falls, so the usual dose may cause overdose.
Q: What is the UK low-risk drinking guideline? | No more than 14 units a week, spread over several days.
SUM: Pharmacies deliver OST and harm reduction services.
SUM: Check identity, intoxication and missed doses before supplying OST.
SRC: Department of Health and Social Care, Drug misuse and dependence: UK guidelines on clinical management | guidance | 2017 | https://www.gov.uk/government/publications/drug-misuse-and-dependence-uk-guidelines-on-clinical-management
SRC: NICE CG115, Alcohol-use disorders: diagnosis, assessment and management of harmful drinking and alcohol dependence | guidance | 2011 | https://www.nice.org.uk/guidance/cg115
M1#pharmacy-u10-10-q1@2: What should a pharmacist check before supervising a methadone dose? | That the person isn't intoxicated and is who they say | That they have brought their own cup for the dose | That they have a repeat prescription for next week | That they have eaten something before the dose | That their last urine drug screen was negative | Intoxication with other substances increases overdose risk.
M2#pharmacy-u10-10-q2@1: Which vitamin is given to people at risk of Wernicke's encephalopathy? | Thiamine | Vitamin C | Vitamin D | Folic acid only | Vitamin K | Thiamine deficiency causes Wernicke's encephalopathy.
M3#pharmacy-u10-10-q3@2: Someone on methadone has missed four days of doses. What should happen? | Contact the prescriber before supplying | Give the usual dose as prescribed today | Give today's dose plus one missed dose | Give half the usual dose and recheck tomorrow | Supply the missed doses for them to take at home | Tolerance may have fallen, so the usual dose could be dangerous.
Q: What is opioid substitution therapy? | Treatment of opioid dependence with methadone or buprenorphine.
Q: How can buprenorphine be given for opioid dependence? | Sublingually or as a long-acting injection.
Q: How do supervised consumption and instalment dispensing help? | They reduce diversion and overdose.
Q: What cardiac effect does methadone have? | It prolongs the QT interval.
Q: When is the risk of respiratory depression with methadone highest? | Early in treatment or with other sedatives.
Q: What harm reduction services do pharmacies offer? | Needle and syringe programmes, blood-borne virus testing and take-home naloxone with training.
Q: What is used for alcohol withdrawal under medical supervision? | A chlordiazepoxide reducing regimen.
Q: Name three medicines used to prevent alcohol relapse. | Acamprosate, naltrexone and disulfiram.
Q: Why does stigma matter in substance misuse care? | It deters people from seeking care.
Q: Who sets an individual's OST dose? | The prescriber.

## Epilepsy
S: Epilepsy is a tendency to recurrent seizures. Antiseizure medicines control seizures for most people; choosing them safely for women and girls who could become pregnant, and responding correctly to prolonged seizures, are key.
O: Describe first-line treatment choices for common epilepsy types
O: Describe emergency management of prolonged seizures and safety advice
T: Focal seizure | A seizure starting in one area of the brain
T: Status epilepticus | A seizure lasting 5 minutes or more, or repeated seizures without recovery: an emergency
H: Treatment (NICE NG217)
- **Focal seizures**: lamotrigine or levetiracetam first line.
- **Generalised tonic-clonic seizures**: sodium valproate for males and women who can't become pregnant; lamotrigine or levetiracetam for women and girls who could become pregnant.
- **Absence seizures**: ethosuximide.
- Valproate and topiramate are subject to MHRA pregnancy prevention requirements because of birth defects and neurodevelopmental effects.
D: pha-epilepsy-first-line
H: Emergencies and safety
- Call 999 if a seizure lasts 5 minutes or more, or if it's a first seizure or the person is injured; give buccal midazolam if prescribed and trained.
- Driving: DVLA rules apply after seizures; advise the person to check them.
- Pregnancy planning: higher-dose folic acid and specialist review; don't stop medicines suddenly.
- Antiseizure medicine products: keep people on the same manufacturer's product for category 1 drugs (MHRA).
D: pha-seizure-999
D: nurs-status-epilepticus
K: Lamotrigine or levetiracetam for focal seizures; avoid valproate in those who could become pregnant; call 999 for seizures of 5 minutes or more.
!: Starting sodium valproate in a young woman without meeting the Pregnancy Prevention Programme requirements.
Q: When should you call 999 for a seizure? | If it lasts 5 minutes or more (or is a first seizure, or there's injury).
Q: Which drug is first line for absence seizures? | Ethosuximide.
SUM: Choose antiseizure medicines by seizure type and pregnancy potential.
SUM: Prolonged seizures are emergencies; follow driving and pregnancy advice.
SRC: NICE NG217, Epilepsies in children, young people and adults | guidance | 2022 | https://www.nice.org.uk/guidance/ng217
SRC: MHRA, Drug Safety Update: topiramate, introduction of new safety measures including a pregnancy prevention programme | guidance | 2024-06 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u10-11-q1@1: Which is a first-line drug for focal seizures? | Lamotrigine | Ethosuximide | Phenobarbital | Diazepam long term | Gabapentin alone | NICE NG217 recommends lamotrigine or levetiracetam.
M2#pharmacy-u10-11-q2@2: How long must a seizure last before calling 999? | 5 minutes or more | 30 seconds | 1 hour | Only if it happens twice | Never | Seizures of 5 minutes or more risk status epilepticus.
M3#pharmacy-u10-11-q3@1: Which antiseizure medicine needs a pregnancy prevention programme? | Sodium valproate | Levetiracetam | Lamotrigine | Ethosuximide | Clobazam | Valproate is highly teratogenic; topiramate also now has a programme.
Q: What is a focal seizure? | A seizure starting in one area of the brain.
Q: What is status epilepticus? | A seizure lasting 5 minutes or more, or repeated seizures without recovery.
Q: What is first line for generalised tonic-clonic seizures in males? | Sodium valproate.
Q: What is first line for generalised tonic-clonic seizures in women and girls who could become pregnant? | Lamotrigine or levetiracetam.
Q: Why do valproate and topiramate have pregnancy prevention requirements? | They cause birth defects and neurodevelopmental effects.
Q: What emergency medicine may be given for a prolonged seizure? | Buccal midazolam, if prescribed and trained.
Q: Apart from duration, when should you call 999 for a seizure? | If it is a first seizure or the person is injured.
Q: What does pregnancy planning involve in epilepsy? | Higher-dose folic acid and specialist review, without stopping medicines suddenly.
Q: What does MHRA advise for category 1 antiseizure medicines? | Keep people on the same manufacturer's product.
Q: What should people with epilepsy check about driving? | The DVLA rules after seizures.

## Antiepileptic drugs
S: Antiseizure medicines have narrow margins, many interactions and specific serious adverse effects. Careful titration, brand consistency and counselling prevent harm.
O: Describe key adverse effects and interactions of major antiseizure medicines
O: Apply safe switching and counselling practice
T: Enzyme-inducing antiseizure medicine | A drug such as carbamazepine or phenytoin that induces liver enzymes and lowers levels of other drugs
T: Stevens-Johnson syndrome | A severe skin and mucosal reaction, linked to drugs such as lamotrigine and carbamazepine
H: Key drugs
- **Carbamazepine**: enzyme inducer (reduces hormonal contraception and many drugs), hyponatraemia, rash (HLA-B*15:02 risk in some ancestries), blood disorders.
- **Phenytoin**: non-linear kinetics, narrow range, gum hypertrophy, enzyme induction; monitor levels.
- **Lamotrigine**: rash including SJS, minimised by slow titration (slower still with valproate); combined hormonal contraception lowers lamotrigine levels.
- **Levetiracetam**: mood and behaviour changes.
- **Sodium valproate**: teratogenic, liver toxicity, pancreatitis, weight gain, tremor.
D: pha-aed-key-risks
D: med-phenytoin-curve
H: Safe practice
- MHRA categories: keep people on the same product for category 1 drugs (carbamazepine, phenytoin, phenobarbital, primidone); use clinical judgement for category 2.
- Don't stop suddenly (risk of seizures); follow titration schedules exactly.
- Check every new medicine for interactions, especially with enzyme inducers.
D: pha-mhra-aed-categories
DRUG: Lamotrigine | Antiseizure medicine (blocks voltage-gated sodium channels) | Focal and generalised epilepsy; bipolar depression prevention | Rash including Stevens-Johnson syndrome (especially early or with fast titration or valproate), dizziness, diplopia | Follow the titration schedule exactly; report any rash, fever or mouth ulcers; combined hormonal contraception lowers levels; don't stop suddenly (check the BNF)
K: Know each drug's major risks; titrate lamotrigine slowly; keep category 1 drugs on one product; never stop suddenly.
!: Restarting lamotrigine at the previous full dose after a long break, rather than re-titrating, risking severe rash.
Q: Name two enzyme-inducing antiseizure medicines. | For example carbamazepine and phenytoin.
Q: Why is lamotrigine titrated slowly? | To reduce the risk of serious rash, including Stevens-Johnson syndrome.
SUM: Antiseizure medicines have specific serious risks and interactions.
SUM: Brand consistency, titration and gradual withdrawal keep people safe.
SRC: Joint Formulary Committee, British National Formulary: epilepsy | guidance | 2026 | https://bnf.nice.org.uk/
SRC: MHRA, Drug Safety Update: antiepileptic drugs, updated advice on switching between different manufacturers' products | guidance | 2017-11 | https://www.gov.uk/drug-safety-update
M2#pharmacy-u10-12-q1@1: Which antiseizure medicine reduces the effectiveness of hormonal contraception? | Carbamazepine | Levetiracetam | Lamotrigine | Ethosuximide | Gabapentin | Carbamazepine induces enzymes that metabolise contraceptive hormones.
M2#pharmacy-u10-12-q2@2: Someone on lamotrigine develops a new widespread rash. What's right? | Urgent medical review | Ignore it if mild | Double the dose | Add an antihistamine and continue | Stop the contraceptive | Rash may signal Stevens-Johnson syndrome.
M3#pharmacy-u10-12-q3@2: Which drug's levels are lowered by combined hormonal contraception? | Lamotrigine | Carbamazepine | Phenytoin | Sodium valproate | Levetiracetam | Oestrogen increases lamotrigine glucuronidation.
Q: What is an enzyme-inducing antiseizure medicine? | A drug such as carbamazepine or phenytoin that induces liver enzymes and lowers levels of other drugs.
Q: What is Stevens-Johnson syndrome? | A severe skin and mucosal reaction, linked to drugs such as lamotrigine and carbamazepine.
Q: Which genetic marker raises carbamazepine rash risk in some ancestries? | HLA-B*15:02.
Q: Name three adverse effects of carbamazepine. | Hyponatraemia, rash and blood disorders, as well as enzyme induction.
Q: Why are phenytoin levels monitored? | It has non-linear kinetics and a narrow range.
Q: What gum problem can phenytoin cause? | Gum hypertrophy.
Q: When is lamotrigine titration slower still? | When taken with valproate.
Q: What adverse effect of levetiracetam needs counselling? | Mood and behaviour changes.
Q: Name four adverse effects of sodium valproate. | Teratogenicity, liver toxicity, pancreatitis, weight gain and tremor.
Q: Which antiseizure medicines are MHRA category 1? | Carbamazepine, phenytoin, phenobarbital and primidone.

## Parkinson's disease
S: Parkinson's disease causes slowness, stiffness and tremor from dopamine loss. Dopaminergic medicines control symptoms, and giving them on time, especially in hospital, is critical.
O: Describe the medicines used in Parkinson's disease
O: Explain why Parkinson's medicines are time-critical and which drugs to avoid
T: Levodopa | The precursor of dopamine, given with a decarboxylase inhibitor (co-careldopa or co-beneldopa)
T: Impulse control disorder | Compulsive behaviours such as gambling or shopping, associated with dopamine agonists
H: Treatment (NICE NG71)
- **Levodopa** (with carbidopa or benserazide) for motor symptoms that affect quality of life.
- **Dopamine agonists** (ropinirole, pramipexole, rotigotine patch) and **MAO-B inhibitors** (rasagiline) as alternatives early on.
- Adjuncts later: COMT inhibitors, amantadine, apomorphine.
- **Dopamine agonists**: warn about impulse control disorders and sudden sleep onset (affecting driving).
H: Safety
- **Time-critical**: missed or late doses cause rapid deterioration; in hospital give doses within 30 minutes of the scheduled time and never stop them abruptly (risk of a neuroleptic malignant-like syndrome).
- Avoid dopamine antagonists: metoclopramide, prochlorperazine, most antipsychotics; use domperidone for nausea where suitable (with its cardiac cautions).
- Nil by mouth: use alternatives such as a rotigotine patch under specialist advice.
D: pha-pd-time-critical
D: pha-pd-avoid
D: nurs-parkinsons-medicines
K: Levodopa and dopamine agonists treat Parkinson's; doses are time-critical; avoid metoclopramide and antipsychotics.
!: Prescribing metoclopramide for nausea in someone with Parkinson's disease.
Q: Why are Parkinson's medicines time-critical? | Late or missed doses cause rapid loss of mobility and other complications.
Q: Which antiemetic is usually suitable in Parkinson's? | Domperidone (with its cautions).
SUM: Dopaminergic medicines control Parkinson's symptoms.
SUM: Give doses on time and avoid dopamine antagonists.
SRC: NICE NG71, Parkinson's disease in adults | guidance | 2017 | https://www.nice.org.uk/guidance/ng71
SRC: Parkinson's UK, Get It On Time: medicines in hospital | guidance | 2024 | https://www.parkinsons.org.uk/
M1#pharmacy-u10-13-q1@2: Which antiemetic should be avoided in Parkinson's disease? | Metoclopramide | Domperidone | Ondansetron | Cyclizine | None need avoiding | Metoclopramide blocks central D2 receptors.
M2#pharmacy-u10-13-q2@1: Which side effect of dopamine agonists needs counselling? | Impulse control disorders such as gambling | Hair loss and thinning, especially in women | Weight loss and reduced appetite | Insomnia and vivid dreams only | Raised blood glucose and thirst | Compulsive behaviours are a recognised risk.
M2#pharmacy-u10-13-q3@2: How soon should a Parkinson's dose be given in hospital? | Within 30 minutes of its scheduled time | Within 2 hours of its scheduled time | At the next routine drug round | When the patient asks for it | Within 4 hours of its scheduled time | Late or missed doses cause rapid loss of mobility, swallowing problems and other complications.
Q: What causes Parkinson's disease symptoms? | Dopamine loss, causing slowness, stiffness and tremor.
Q: What is levodopa given with? | A decarboxylase inhibitor, as co-careldopa or co-beneldopa.
Q: Name three dopamine agonists. | Ropinirole, pramipexole and rotigotine.
Q: Which MAO-B inhibitor is used early in Parkinson's? | Rasagiline.
Q: Name three adjuncts used later in Parkinson's. | COMT inhibitors, amantadine and apomorphine.
Q: Which sleep effect of dopamine agonists affects driving? | Sudden sleep onset.
Q: What risk follows abruptly stopping Parkinson's medicines? | A neuroleptic malignant-like syndrome.
Q: What can be used if someone with Parkinson's is nil by mouth? | Alternatives such as a rotigotine patch, under specialist advice.
Q: Why avoid most antipsychotics and prochlorperazine in Parkinson's? | They are dopamine antagonists and worsen symptoms.
Q: What is an impulse control disorder? | Compulsive behaviours such as gambling or shopping, linked to dopamine agonists.

## Migraine
S: Migraine causes disabling headaches, often with nausea and sensitivity to light. Effective acute treatment, preventing medication overuse headache and offering prophylaxis when attacks are frequent improve quality of life.
O: Describe acute treatment and prophylaxis of migraine
O: Recognise medication overuse headache and red flag headaches
T: Triptan | A 5-HT1B/1D agonist used for acute migraine, such as sumatriptan
T: Medication overuse headache | A chronic headache caused by frequent use of acute headache medicines
H: Acute treatment (NICE CG150)
- A triptan with an NSAID or paracetamol; an antiemetic if needed.
- Triptans are contraindicated in coronary or cerebrovascular disease and uncontrolled hypertension.
- Avoid opioids for migraine.
D: pha-migraine-plan
H: Prophylaxis and overuse
- Offer prophylaxis for frequent or disabling attacks: propranolol, amitriptyline, candesartan; topiramate only with strict pregnancy prevention requirements; CGRP-targeting treatments through specialists.
- **Medication overuse headache**: triptans or opioids on 10 or more days a month, or simple analgesics on 15 or more days a month; managed by stopping the overused medicine with support.
- **Red flags**: sudden severe ("thunderclap") headache, new headache with fever or neck stiffness, neurological deficits, headache after head injury, new headache in someone over 50, or with cancer or immunosuppression: refer urgently.
D: pha-moh-thresholds
D: med-headache-flags
K: Triptan plus NSAID or paracetamol for attacks; prophylaxis for frequent attacks; watch for medication overuse and red flags.
!: Supplying analgesics most days of the month for headaches without considering medication overuse headache.
Q: What defines medication overuse from triptans? | Using them on 10 or more days a month.
Q: Name a red flag headache. | A sudden, severe "thunderclap" headache (or headache with fever and neck stiffness, among others).
SUM: Treat attacks with triptans and simple analgesics.
SUM: Prevent overuse headache and refer red flags.
SRC: NICE CG150, Headaches in over 12s: diagnosis and management | guidance | 2021 | https://www.nice.org.uk/guidance/cg150
SRC: British Association for the Study of Headache, National headache management system for adults | guidance | 2019 | https://www.bash.org.uk/
M1#pharmacy-u10-14-q1@1: Which is a recommended acute treatment for migraine? | A triptan with an NSAID or paracetamol | Regular codeine for several days | Propranolol taken at the onset | Amitriptyline taken at the onset | Diazepam to relax the muscles | NICE recommends combination acute treatment.
M2#pharmacy-u10-14-q2@2: Which condition contraindicates triptans? | Coronary heart disease | Asthma | Hay fever | Mild acne | Previous appendicitis | Triptans cause vasoconstriction, so they're contraindicated in coronary heart disease.
M3#pharmacy-u10-14-q3@1: Someone uses a triptan on 14 days a month. What's likely? | Medication overuse headache | Triptan allergy | Normal use | Migraine cure | Triptans never cause problems | Triptans on 10 or more days a month can cause overuse headache.
Q: How do triptans work? | They are 5-HT1B/1D agonists.
Q: What is added to acute migraine treatment if needed? | An antiemetic.
Q: Should opioids be used for migraine? | No; they should be avoided.
Q: Which blood pressure state contraindicates triptans? | Uncontrolled hypertension.
Q: Name three migraine prophylaxis options. | Propranolol, amitriptyline and candesartan.
Q: What restrictions apply to topiramate for migraine prophylaxis? | Strict pregnancy prevention requirements.
Q: Who provides CGRP-targeting migraine treatments? | Specialists.
Q: How often must simple analgesics be used to cause medication overuse headache? | On 15 or more days a month.
Q: How is medication overuse headache managed? | By stopping the overused medicine with support.
Q: Name three headache red flags besides thunderclap headache. | Fever or neck stiffness, neurological deficit, headache after head injury, or new headache over 50.

## Multiple sclerosis
S: Multiple sclerosis is an immune-mediated condition damaging the central nervous system. Disease-modifying therapies are specialist medicines; pharmacists help with symptom management and the safety of high-risk treatments.
O: Describe the principles of treating multiple sclerosis
O: Identify medicines used for common MS symptoms
T: Disease-modifying therapy (DMT) | A medicine that reduces relapses and slows progression in MS, prescribed by specialists
T: Relapse | New or worsening symptoms lasting more than 24 hours, without infection or fever
H: Treatment (NICE NG220)
- **DMTs** (injectable, oral and infusion therapies) are started and monitored by specialist services; many need infection screening, vaccination planning and blood monitoring.
- **Relapses**: high-dose corticosteroids for some, after excluding infection.
D: pha-dmt-checks
D: med-ms-courses
H: Symptom management
- Spasticity: baclofen or gabapentin, with physiotherapy.
- Fatigue: address sleep, mood and medicines; some specialist options.
- Bladder symptoms: antimuscarinics with care (cognition) or other options.
- Neuropathic pain: as in the neuropathic pain lesson.
- Check new medicines with the specialist team, because of immunosuppression and interactions, and refer new infections promptly.
- Counsel people on DMTs about infection risks and vaccines, following the specialist team's advice.
D: pha-ms-symptoms
K: DMTs are specialist medicines with significant monitoring; pharmacists support symptom treatment and safety.
!: Treating a new infection in someone on an immunosuppressive DMT without considering their treatment and the need for prompt review.
Q: Who starts disease-modifying therapies for MS? | Specialist MS services.
Q: Which medicines are used for MS spasticity? | Baclofen or gabapentin, with physiotherapy.
SUM: DMTs are specialist treatments with monitoring requirements.
SUM: Symptom management uses familiar medicines with care.
SRC: NICE NG220, Multiple sclerosis in adults: management | guidance | 2022 | https://www.nice.org.uk/guidance/ng220
SRC: Joint Formulary Committee, British National Formulary: multiple sclerosis | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u10-15-q1@1: Who prescribes disease-modifying therapies for MS? | Specialist services | Community pharmacists alone | Dentists | Any GP without input | Physiotherapists | DMTs are started and monitored by specialists.
M2#pharmacy-u10-15-q2@2: Which drug is used for spasticity in MS? | Baclofen | Atorvastatin | Omeprazole | Salbutamol | Levothyroxine | Baclofen is a GABA-B agonist muscle relaxant.
M2#pharmacy-u10-15-q3@1: What should be excluded before treating an MS relapse with steroids? | Infection | Hay fever | Low vitamin D only | High cholesterol | Dehydration only | Infection can mimic or trigger a relapse.
Q: What kind of condition is multiple sclerosis? | An immune-mediated condition damaging the central nervous system.
Q: What is a disease-modifying therapy in MS? | A specialist medicine that reduces relapses and slows progression.
Q: What is an MS relapse? | New or worsening symptoms lasting more than 24 hours, without infection or fever.
Q: How are some MS relapses treated? | With high-dose corticosteroids, after excluding infection.
Q: What checks do many MS DMTs need? | Infection screening, vaccination planning and blood monitoring.
Q: How should MS fatigue be approached? | Address sleep, mood and medicines, with some specialist options.
Q: Why use antimuscarinics with care for bladder symptoms in MS? | They can affect cognition.
Q: Why check new medicines with the MS specialist team? | Because of immunosuppression and interactions with DMTs.
Q: What advice should people on DMTs get about vaccines? | Follow the specialist team's advice on infection risks and vaccines.
Q: What should happen when someone on an immunosuppressive DMT gets a new infection? | Refer promptly, considering their treatment.

## Pain physiology and assessment
S: Pain is a personal experience shaped by biology, psychology and circumstances. Classifying the type of pain and assessing it properly guide the right treatment and reveal when pain signals something serious.
O: Distinguish nociceptive, neuropathic and nociplastic pain
O: Assess pain and recognise red flags
T: Neuropathic pain | Pain from damage or disease of the nervous system, often burning, shooting or electric
T: Nociplastic pain | Pain from altered pain processing without clear tissue or nerve damage, such as chronic primary pain
H: Types of pain
- **Nociceptive**: from tissue damage (injury, inflammation, arthritis).
- **Neuropathic**: from nerve damage (diabetic neuropathy, shingles, sciatica).
- **Nociplastic**: altered processing (fibromyalgia, chronic primary pain).
- **Acute** pain is usually short and linked to injury; **chronic** pain lasts more than 3 months and needs a different approach.
D: pha-pain-types
H: Assessment
- Use a structured history (such as SOCRATES: site, onset, character, radiation, associations, time course, exacerbating and relieving factors, severity).
- Use pain scales (numerical rating), and observational tools such as the Abbey Pain Scale for people who can't report pain.
- Ask about function, sleep, mood and what matters to the person.
- **Red flags** (refer): for back pain, saddle numbness, bladder or bowel changes (cauda equina), fever, weight loss or history of cancer; for chest or abdominal pain, emergency features.
D: pha-back-pain-flags
D: nurs-socrates
K: Classify pain as nociceptive, neuropathic or nociplastic, assess it in a structured way, and refer red flags.
!: Treating new back pain with saddle numbness and bladder changes with stronger analgesics instead of emergency referral.
Q: What is neuropathic pain? | Pain from damage or disease of the nervous system.
Q: Which tool helps assess pain in people with dementia? | The Abbey Pain Scale.
SUM: Pain type guides treatment.
SUM: Structured assessment and red flags keep people safe.
SRC: NICE NG193, Chronic pain (primary and secondary) in over 16s | guidance | 2021 | https://www.nice.org.uk/guidance/ng193
SRC: Faculty of Pain Medicine, Opioids Aware: pain assessment | guidance | 2024 | https://www.fpm.ac.uk/opioids-aware
M1#pharmacy-u10-16-q1@1: Which describes neuropathic pain? | Burning or shooting pain from nerve damage | Throbbing pain from a sprained ankle | Aching pain from joint inflammation | Cramping pain from a hollow organ | Sharp pain from a cut to the skin | Nerve damage causes characteristic burning or shooting pain.
M2#pharmacy-u10-16-q2@2: Back pain with saddle numbness and new bladder problems suggests what? | Possible cauda equina syndrome needing emergency referral | Simple muscular back strain needing rest and analgesia | Kidney stones, needing fluids and an NSAID | Sciatica, needing physiotherapy and stretches | Osteoarthritis of the spine with normal ageing | These are red flags for cauda equina syndrome.
M2#pharmacy-u10-16-q3@1: How long does pain last before it's called chronic? | More than 3 months | More than 1 week | More than 1 day | More than 5 years | More than 1 hour | Pain is called chronic when it lasts or recurs for more than 3 months.
Q: What is nociceptive pain? | Pain from tissue damage, such as injury, inflammation or arthritis.
Q: What is nociplastic pain? | Pain from altered pain processing without clear tissue or nerve damage, such as fibromyalgia.
Q: Give two examples of neuropathic pain. | Diabetic neuropathy, shingles pain and sciatica.
Q: How does acute pain differ from chronic pain? | Acute pain is usually short and linked to injury; chronic pain lasts over 3 months and needs a different approach.
Q: What does SOCRATES stand for in pain assessment? | Site, onset, character, radiation, associations, time course, exacerbating and relieving factors, and severity.
Q: What type of scale rates pain severity? | A numerical rating scale.
Q: What should be asked about besides pain intensity? | Function, sleep, mood and what matters to the person.
Q: Name three back pain red flags. | Saddle numbness, bladder or bowel changes, fever, weight loss or a history of cancer.
Q: What does saddle numbness with bladder changes suggest? | Cauda equina syndrome, needing emergency referral.
Q: What shapes the experience of pain? | Biology, psychology and circumstances.

## Analgesic ladder and simple analgesics
S: Paracetamol and NSAIDs are the foundation of treating acute pain, used at the right dose and duration. For chronic primary pain, though, NICE advises against starting most analgesics.
O: Use paracetamol and NSAIDs safely for acute pain
O: Apply NICE guidance on medicines for chronic primary pain
T: WHO analgesic ladder | A stepwise approach to pain treatment, originally for cancer pain
T: Chronic primary pain | Chronic pain without a clear underlying condition, such as fibromyalgia
H: Simple analgesics
- **Paracetamol**: effective for many acute pains; take care with the maximum daily dose, lower body weight, liver disease and alcohol use, and check for paracetamol in combination products (see the BNF for doses).
- **NSAIDs** (ibuprofen, naproxen): lowest effective dose for the shortest time; GI, renal and cardiovascular risks; avoid in heart failure, renal impairment, peptic ulcer, and with anticoagulants.
- **Topical NSAIDs** for osteoarthritis of the knee or hand, with less systemic risk.
- The WHO ladder (non-opioid, weak opioid, strong opioid) was designed for cancer pain and isn't a model for chronic non-cancer pain.
D: pha-nsaid-avoid
D: nurs-analgesic-ladder
H: Chronic primary pain (NICE NG193)
- Offer exercise, psychological therapies and acupuncture; consider an antidepressant (such as amitriptyline or duloxetine).
- Don't start paracetamol, NSAIDs, opioids, gabapentinoids or benzodiazepines; review and reduce existing ones with the person.
D: pha-chronic-primary-pain
K: Paracetamol and NSAIDs for acute pain, used safely; for chronic primary pain, NICE favours exercise, psychological therapy and antidepressants over analgesics.
!: Missing that someone is taking two paracetamol-containing products at once, exceeding the daily maximum.
Q: What does NICE advise about starting analgesics for chronic primary pain? | Don't start paracetamol, NSAIDs, opioids, gabapentinoids or benzodiazepines.
Q: When are topical NSAIDs useful? | For osteoarthritis of the knee or hand.
SUM: Simple analgesics are effective for acute pain when used safely.
SUM: Chronic primary pain needs non-drug approaches and selected antidepressants.
SRC: NICE NG193, Chronic pain (primary and secondary) in over 16s | guidance | 2021 | https://www.nice.org.uk/guidance/ng193
SRC: Joint Formulary Committee, British National Formulary: paracetamol and NSAIDs | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u10-17-q1@1: Which simple analgesic is safest for someone with a stomach ulcer? | Paracetamol | Ibuprofen | Naproxen | Aspirin | Diclofenac | NSAIDs and aspirin reduce protective prostaglandins and can worsen ulcers; paracetamol doesn't.
M2#pharmacy-u10-17-q2@2: What does NICE recommend for chronic primary pain? | Exercise, psychological therapy and possibly an antidepressant | Long-term opioids, titrated to the lowest effective dose | Gabapentin or pregabalin as first-line medicines | Paracetamol and an NSAID taken regularly together | Benzodiazepines for the muscle tension and anxiety | NG193 advises against starting most analgesics.
M3#pharmacy-u10-17-q3@2: A customer takes paracetamol tablets and a cold remedy. What should you check? | Whether the cold remedy also contains paracetamol | Whether the cold remedy contains a decongestant | Whether they are taking any antihistamines | Whether they have had a flu vaccine this year | Whether they have been taking it with food | Combination products can lead to accidental overdose.
Q: What is the WHO analgesic ladder? | A stepwise approach of non-opioid, weak opioid, then strong opioid, originally for cancer pain.
Q: Is the WHO ladder a model for chronic non-cancer pain? | No; it was designed for cancer pain.
Q: What is chronic primary pain? | Chronic pain without a clear underlying condition, such as fibromyalgia.
Q: Which factors need care with paracetamol dosing? | The maximum daily dose, lower body weight, liver disease and alcohol use.
Q: How should NSAIDs be used? | At the lowest effective dose for the shortest time.
Q: What are the main risks of NSAIDs? | GI, renal and cardiovascular risks.
Q: Name three situations to avoid NSAIDs. | Heart failure, renal impairment, peptic ulcer and with anticoagulants.
Q: Which non-drug treatments does NICE offer for chronic primary pain? | Exercise, psychological therapies and acupuncture.
Q: Which antidepressants may be considered for chronic primary pain? | Amitriptyline or duloxetine.
Q: What should happen to existing analgesics in chronic primary pain? | Review and reduce them with the person.

## Opioids
S: Opioids relieve severe acute and cancer pain but have limited benefit and real harms in long-term non-cancer pain. Safe prescribing, counselling and review prevent dependence, overdose and adverse effects.
O: Use opioids safely, including conversions, laxatives and counselling
O: Recognise and manage opioid harms
T: Opioid-induced constipation | Constipation caused by opioids, which doesn't wear off and needs preventive laxatives
T: Breakthrough dose | An extra dose for pain occurring despite regular analgesia, often about a sixth to a tenth of the 24-hour regular dose
H: Using opioids safely
- **Acute and cancer pain**: opioids are effective; titrate to effect and review.
- **Chronic non-cancer pain**: benefit is limited; if used, agree goals, use low doses, review regularly and plan to taper if goals aren't met (Opioids Aware).
- Always co-prescribe a laxative (a stimulant with a softener) for regular opioids.
- **Conversions** between opioids and routes use equianalgesic tables in the BNF; use caution and dose reductions when switching.
- **Fentanyl patches**: not for opioid-naive people or acute pain; heat increases absorption; fold and dispose of used patches safely.
D: pha-opioids-aware
D: med-opioid-start
D: pha-fentanyl-patch-heat
H: Harms and counselling
- Constipation, nausea, drowsiness, respiratory depression (especially with other sedatives such as gabapentinoids, benzodiazepines and alcohol), dependence and tolerance.
- Drug driving: it's an offence to drive impaired; counsel about driving.
- Safe storage, take-home naloxone where at risk, and gradual tapering when stopping long-term opioids.
D: pha-opioid-harms
DRUG: Morphine (oral) | Strong opioid: mu-receptor agonist | Severe acute pain, cancer pain, palliative breathlessness | Constipation, nausea, drowsiness, respiratory depression, dependence; accumulation of active metabolite in renal impairment | Regular laxative; counsel on driving and sedation; dose by the BNF and titrate; review regularly; Schedule 2 (or 5 for low-strength liquids) CD rules
K: Opioids work for acute and cancer pain; in chronic non-cancer pain use cautiously with review. Always prescribe a laxative and use BNF conversion tables.
!: Starting a fentanyl patch in someone who has never taken opioids.
Q: What should be co-prescribed with regular opioids? | A laxative.
Q: Why aren't fentanyl patches used in opioid-naive people? | They deliver a high dose that can cause respiratory depression.
SUM: Use opioids carefully, with clear goals and review.
SUM: Prevent constipation, counsel on harms and use conversion tables.
SRC: Faculty of Pain Medicine, Opioids Aware | guidance | 2024 | https://www.fpm.ac.uk/opioids-aware
SRC: MHRA, Drug Safety Update: opioids, risk of dependence and addiction | guidance | 2020-09 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u10-18-q1@1: What should be prescribed with regular opioids? | A laxative | An antacid | An antihistamine | A diuretic | A sleeping tablet | Tolerance doesn't develop to opioid constipation, so a regular laxative is needed.
M2#pharmacy-u10-18-q2@2: Why is an opioid with gabapentin a concern? | Increased risk of respiratory depression | It reduces the opioid's analgesic effect | It increases the risk of serotonin syndrome | It increases the risk of GI bleeding | No interaction of clinical importance | Both cause CNS and respiratory depression.
M3#pharmacy-u10-18-q3@1: What is a typical breakthrough dose of an opioid? | About a sixth to a tenth of the 24-hour dose | About a quarter to a third of the 24-hour dose | About half of the 24-hour dose | About a twentieth of the 24-hour dose | The same as one regular dose | Breakthrough doses are usually a fraction of the regular daily dose.
Q: What is opioid-induced constipation? | Constipation caused by opioids that doesn't wear off and needs preventive laxatives.
Q: What laxative combination is used with regular opioids? | A stimulant with a softener.
Q: How should opioids be used in chronic non-cancer pain? | Agree goals, use low doses, review regularly and taper if goals aren't met.
Q: What guides conversions between opioids? | Equianalgesic tables in the BNF, with caution and dose reductions.
Q: How does heat affect fentanyl patches? | It increases absorption.
Q: How should used fentanyl patches be disposed of? | Folded and disposed of safely.
Q: Which drugs increase respiratory depression with opioids? | Other sedatives such as gabapentinoids, benzodiazepines and alcohol.
Q: What driving advice goes with opioids? | It's an offence to drive impaired, so counsel about driving.
Q: Why is morphine a concern in renal impairment? | Its active metabolite accumulates.
Q: How should long-term opioids be stopped? | By gradual tapering.

## Neuropathic pain
S: Neuropathic pain responds poorly to standard analgesics. Specific medicines help some people, but they need careful titration, review and attention to misuse and sedation.
O: Describe NICE's pharmacological options for neuropathic pain
O: Use gabapentinoids safely
T: Gabapentinoid | Gabapentin or pregabalin, used for neuropathic pain and controlled as Schedule 3 drugs
T: Trigeminal neuralgia | Severe facial pain attacks, treated first with carbamazepine
H: Treatment (NICE CG173)
- Offer a choice of **amitriptyline, duloxetine, gabapentin or pregabalin**; if the first isn't effective or tolerated, switch to another.
- **Carbamazepine** for trigeminal neuralgia.
- **Capsaicin cream** for localised pain in people who want to avoid oral treatment.
- **Tramadol** only for short-term rescue.
D: pha-neuropathic-options
H: Safety
- Titrate up gradually and review benefit; stop if not helping.
- **Gabapentinoids**: Schedule 3 CDs; misuse and dependence; respiratory depression with opioids; dose reductions in renal impairment; taper when stopping.
- **Amitriptyline**: sedation and antimuscarinic effects; caution in older people and overdose risk.
- Use the BNF for titration schedules and renal dose adjustments, and agree a review date at the start.
- Explain that benefit may take a few weeks of titration, and that sedation and dizziness are common early.
D: pha-gabapentinoid-safety
K: Amitriptyline, duloxetine, gabapentin or pregabalin for neuropathic pain, switching if ineffective; gabapentinoids are Schedule 3 with misuse and respiratory risks.
!: Continuing pregabalin long term without reviewing whether it's helping.
Q: Name NICE's four first-line options for neuropathic pain. | Amitriptyline, duloxetine, gabapentin and pregabalin.
Q: What is first-line treatment for trigeminal neuralgia? | Carbamazepine.
SUM: Neuropathic pain needs specific medicines, titrated and reviewed.
SUM: Gabapentinoids carry misuse and respiratory risks.
SRC: NICE CG173, Neuropathic pain in adults: pharmacological management in non-specialist settings | guidance | 2020 | https://www.nice.org.uk/guidance/cg173
SRC: MHRA, Drug Safety Update: pregabalin, risk of severe respiratory depression | guidance | 2021-02 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u10-19-q1@1: Which is first-line for trigeminal neuralgia? | Carbamazepine | Morphine | Paracetamol | Ibuprofen | Sertraline | NICE recommends carbamazepine first for trigeminal neuralgia, with specialist referral if needed.
M2#pharmacy-u10-19-q2@2: Which gabapentinoid risk is increased with opioids? | Respiratory depression | Hypertension | Serotonin syndrome | GI bleeding | Hyperkalaemia | The MHRA warns of severe respiratory depression.
M2#pharmacy-u10-19-q3@1: Which is a first-line option for neuropathic pain? | Duloxetine | Codeine | Aspirin | Diazepam | Prednisolone | Duloxetine is one of NICE's four first-line options.
Q: What is a gabapentinoid? | Gabapentin or pregabalin, used for neuropathic pain and controlled as Schedule 3 drugs.
Q: What is trigeminal neuralgia? | Severe attacks of facial pain.
Q: What should happen if the first neuropathic pain medicine doesn't work? | Switch to another of the first-line options.
Q: When is capsaicin cream used for neuropathic pain? | For localised pain in people who want to avoid oral treatment.
Q: What role does tramadol have in neuropathic pain? | Only short-term rescue.
Q: Why are gabapentinoid doses reduced in some people? | Doses are reduced in renal impairment.
Q: What are the cautions with amitriptyline for neuropathic pain? | Sedation and antimuscarinic effects, caution in older people, and overdose risk.
Q: How quickly do neuropathic pain medicines work? | Benefit may take a few weeks of titration.
Q: What side effects are common early with neuropathic pain medicines? | Sedation and dizziness.
Q: What should be agreed at the start of neuropathic pain treatment? | A review date.

## Palliative care symptom control
S: In palliative and end-of-life care, the aim is comfort and dignity. Anticipatory medicines and syringe pumps let symptoms be controlled quickly at home or in hospital, and pharmacists make sure they're available.
O: Describe anticipatory medicines for the last days of life
O: Explain the role of the pharmacist in palliative care
T: Anticipatory medicines | "Just in case" medicines prescribed in advance for common end-of-life symptoms
T: Syringe pump (CSCI) | A continuous subcutaneous infusion of medicines over 24 hours
H: Common symptoms and medicines (NICE NG31)
- **Pain** and breathlessness: an opioid such as morphine.
- **Nausea and vomiting**: levomepromazine, haloperidol or cyclizine, depending on the cause.
- **Agitation**: midazolam.
- **Respiratory secretions**: hyoscine butylbromide or glycopyrronium.
- Anticipatory medicines are prescribed with clear doses, indications and maximum frequencies (see the BNF and local palliative care guidelines).
D: pha-palliative-symptoms
D: nurs-anticipatory-medicines
H: The pharmacist's role
- Make sure anticipatory medicines are available, including out of hours; many pharmacies stock a palliative care list.
- Check syringe pump combinations for compatibility and doses for renal function (for example opioid choice in renal impairment).
- Support families with information and safe disposal of controlled drugs after death.
D: pha-palliative-pharmacist
K: Anticipatory medicines cover pain, nausea, agitation and secretions; pharmacists ensure availability, safe doses and compatibility.
!: Being unable to supply anticipatory medicines out of hours because stock wasn't planned for.
Q: Name the four symptoms anticipatory medicines usually cover. | Pain, nausea and vomiting, agitation and respiratory secretions.
Q: What is a syringe pump used for? | Continuous subcutaneous infusion of medicines over 24 hours.
SUM: Anticipatory medicines enable rapid symptom control at the end of life.
SUM: Pharmacists ensure availability, compatibility and safe doses.
SRC: NICE NG31, Care of dying adults in the last days of life | guidance | 2015 | https://www.nice.org.uk/guidance/ng31
SRC: Wilcock A, Howard P, Charlesworth S (editors), Palliative Care Formulary, 8th edition, Pharmaceutical Press | secondary | 2022
M1#pharmacy-u10-20-q1@1: Which medicine is used for agitation at the end of life? | Midazolam | Metformin | Atorvastatin | Ramipril | Omeprazole | Midazolam is the usual anticipatory medicine for agitation.
M2#pharmacy-u10-20-q2@2: What are anticipatory medicines? | Medicines prescribed in advance for likely end-of-life symptoms | Medicines given before surgery to prevent complications | Medicines taken before travel to prevent illness abroad | Medicines given to prevent symptoms after chemotherapy | Long-term preventive medicines such as statins | Having them ready in the home allows rapid symptom control, including out of hours.
M2#pharmacy-u10-20-q3@1: Which drug treats noisy respiratory secretions at the end of life? | Hyoscine butylbromide | Salbutamol nebules | Furosemide injection | Dexamethasone | Haloperidol | Antimuscarinics such as hyoscine butylbromide reduce respiratory secretions.
Q: What is the aim of palliative and end-of-life care? | Comfort and dignity.
Q: What are anticipatory medicines? | Medicines prescribed in advance for common end-of-life symptoms.
Q: Which medicine treats pain and breathlessness at the end of life? | An opioid such as morphine.
Q: Name three antiemetics used in palliative care. | Levomepromazine, haloperidol and cyclizine.
Q: What decides the choice of antiemetic in palliative care? | The cause of the nausea and vomiting.
Q: Name two medicines for respiratory secretions at the end of life. | Hyoscine butylbromide and glycopyrronium.
Q: What must anticipatory medicine prescriptions include? | Clear doses, indications and maximum frequencies.
Q: What should pharmacists check for syringe pumps? | Compatibility of combinations and doses for renal function.
Q: How do pharmacies ensure anticipatory medicines are available out of hours? | Many stock a palliative care list of medicines.
Q: What support do families need after a death at home? | Information and safe disposal of controlled drugs.
`;
