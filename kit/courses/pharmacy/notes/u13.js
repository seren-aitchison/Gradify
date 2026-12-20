// School 13: Musculoskeletal, Skin, Eye and Inflammatory Conditions. UK, as at 2026.
// Format: kit/course/notes.js. Standard: docs/CURRICULUM_CONTENT_STANDARD.md
// EDUCATION ONLY. Treatment follows NICE guidance, the BNF, SPCs and local formularies. Any dose is illustrative.
export default `
## Non-steroidal anti-inflammatory drugs
S: NSAIDs relieve pain and inflammation and are among the most widely used medicines, but they cause significant gastrointestinal, kidney and cardiovascular harm. Pharmacists decide daily whether an NSAID is safe.
O: Explain how NSAIDs work and their main adverse effects
O: Assess whether an NSAID is safe for a particular person
T: Cyclo-oxygenase (COX) | The enzyme NSAIDs inhibit; COX-1 protects the stomach and COX-2 drives inflammation
T: COX-2 selective inhibitor | An NSAID such as celecoxib or etoricoxib with less gastrointestinal toxicity but cardiovascular risk
H: Adverse effects
- **Gastrointestinal**: dyspepsia, ulcers and bleeding; risk rises with age, previous ulcers, anticoagulants, SSRIs and corticosteroids.
- **Kidney**: AKI, especially with ACE inhibitors, ARBs and diuretics ("triple whammy") or dehydration.
- **Cardiovascular**: raised blood pressure, heart failure worsening, increased risk of heart attack and stroke (higher with diclofenac and COX-2 inhibitors; naproxen and low-dose ibuprofen have lower risk).
- **Asthma**: some people with asthma have NSAID-sensitive bronchospasm.
D: pha-nsaid-systems
D: pha-nsaid-cv-rank
H: Using NSAIDs safely
- Use the lowest effective dose for the shortest time; topical NSAIDs for localised musculoskeletal pain where suitable.
- Co-prescribe a PPI for people at gastrointestinal risk.
- Avoid in severe heart failure, active ulcers, and the third trimester of pregnancy; caution in CKD.
- Check OTC sales against medicines and conditions; check the BNF and SPC for cautions and doses.
D: pha-nsaid-gi-risk
K: NSAIDs cause gastrointestinal, kidney and cardiovascular harm; use the lowest dose for the shortest time, consider topical forms and PPIs, and check interactions.
!: Selling ibuprofen to someone with heart failure on furosemide and ramipril.
Q: Which enzyme do NSAIDs inhibit? | Cyclo-oxygenase (COX).
Q: Which NSAIDs carry the lowest cardiovascular risk? | Naproxen and low-dose ibuprofen.
SUM: NSAIDs are effective but carry significant risks.
SUM: Assess each person before supply.
SRC: MHRA, Drug Safety Update: diclofenac, new contraindications and warnings | guidance | 2013-06 | https://www.gov.uk/drug-safety-update
SRC: NICE CKS, NSAIDs: prescribing issues | guidance | 2025 | https://cks.nice.org.uk/topics/nsaids-prescribing-issues/
M1#pharmacy-u13-01-q1@1: Which COX isoform protects the stomach lining? | COX-1 | COX-2 | COX-3 | Lipoxygenase | Phospholipase | COX-1 produces protective prostaglandins in the stomach.
M2#pharmacy-u13-01-q2@2: Which person is most at risk of NSAID-induced bleeding? | A 75-year-old taking an SSRI and warfarin | A 25-year-old taking it for a sprained ankle | A 16-year-old taking it for period pain | A 40-year-old runner taking it for knee pain | A 30-year-old taking it for toothache | Age, anticoagulants and SSRIs all increase bleeding risk.
M3#pharmacy-u13-01-q3@2: Which NSAID is associated with the highest cardiovascular risk? | Diclofenac | Naproxen | Low-dose ibuprofen | Topical ibuprofen | Topical diclofenac in small amounts | Diclofenac has cardiovascular risk similar to COX-2 inhibitors.

## Osteoarthritis
S: Osteoarthritis is the commonest joint condition, causing pain and stiffness, mostly in knees, hips and hands. Exercise and weight loss are core treatments, with medicines supporting them.
O: Describe the non-drug and drug management of osteoarthritis
O: Advise on analgesics for osteoarthritis safely
T: Osteoarthritis | A joint condition with cartilage loss and bone changes, causing pain and stiffness
T: Core treatment | Exercise, weight loss where needed, and education, offered to everyone with osteoarthritis
H: Management (NICE NG226)
- **Core**: therapeutic exercise, weight management, information and self-management.
- **Topical NSAIDs** for knee osteoarthritis (and consider for other joints).
- **Oral NSAIDs** at the lowest dose for the shortest time, with a PPI, if topical treatment isn't enough.
- Don't routinely offer paracetamol or weak opioids alone; don't offer strong opioids; glucosamine and some other supplements aren't recommended.
- Intra-articular corticosteroid injections for short-term relief; joint replacement for severe symptoms.
D: pha-oa-do-dont
D: pha-oa-steps
D: med-oa-ladder
H: Counselling
- Explain that pain doesn't mean damage, and exercise helps.
- Walking aids, footwear and heat or cold may help.
- Check OTC analgesic use and supplements; refer a hot, swollen joint (possible infection or gout).
- Check the BNF and SPC before recommending oral NSAIDs, especially in older people, and refer people whose pain stops them working or sleeping.
D: med-hot-joint
K: Exercise and weight loss are core; use topical NSAIDs first, then oral NSAIDs with PPI; NICE advises against routine paracetamol alone and strong opioids.
!: Recommending glucosamine supplements instead of exercise.
Q: Which analgesic is first line in knee osteoarthritis? | A topical NSAID.
Q: Are strong opioids recommended for osteoarthritis? | No, NICE advises against them.
SUM: Exercise and weight management are core treatments.
SUM: Topical then oral NSAIDs are the main medicines.
SRC: NICE NG226, Osteoarthritis in over 16s: diagnosis and management | guidance | 2022 | https://www.nice.org.uk/guidance/ng226
SRC: Versus Arthritis, Osteoarthritis information | secondary | 2025 | https://www.versusarthritis.org/
M1#pharmacy-u13-02-q1@1: What is a core treatment for osteoarthritis? | Therapeutic exercise | Strong opioids | Glucosamine | Weight gain advice | Rest and splints | Exercise reduces pain and improves function.
M2#pharmacy-u13-02-q2@2: Which medicine should be tried first for knee osteoarthritis pain? | Topical NSAID | Oral morphine | Glucosamine | Oral corticosteroid | Codeine alone | NICE recommends topical NSAIDs first for knee osteoarthritis, alongside exercise.
M2#pharmacy-u13-02-q3@1: Which joint symptom needs urgent referral? | A hot, swollen, very painful joint | Morning stiffness for 10 minutes | Knee creaking | Mild ache after walking | Stiffness after sitting | Septic arthritis or gout must be excluded.

## Rheumatoid arthritis
S: Rheumatoid arthritis is an autoimmune disease causing joint inflammation and damage. Starting disease-modifying treatment early protects joints, so recognising it and referring quickly matter.
O: Describe the features and management of rheumatoid arthritis
O: Explain the role of early DMARD treatment
T: Rheumatoid arthritis | An autoimmune inflammatory arthritis, usually affecting small joints symmetrically
T: Treat to target | Adjusting treatment until disease activity reaches remission or low activity
H: Features
- Swollen, painful joints, especially hands and feet, on both sides; morning stiffness lasting over 30 minutes.
- Fatigue and raised inflammatory markers; extra-articular effects (lungs, eyes, heart).
- Refer urgently to rheumatology if persistent synovitis is suspected.
D: pha-ra-features
D: med-oa-ra
H: Management (NICE NG100)
- First line: conventional DMARD monotherapy (methotrexate, leflunomide or sulfasalazine) started early; hydroxychloroquine for mild disease.
- Short-term corticosteroids while DMARDs take effect.
- Escalate (treat to target) with combinations or biologics and targeted therapies (TNF inhibitors, JAK inhibitors) under specialists.
- NSAIDs for symptoms with gastroprotection; cardiovascular risk management, as RA increases heart disease risk.
- Monitoring follows shared care protocols and the BNF.
D: pha-ra-escalation
D: med-ra-t2t
K: Refer suspected RA urgently; start DMARDs early, use short steroid courses, and escalate to biologics to reach remission.
!: Treating swollen hand joints for months with ibuprofen alone without referral.
Q: Which DMARD is usually first line in RA? | Methotrexate.
Q: How long does morning stiffness typically last in RA? | Over 30 minutes.
SUM: RA is an autoimmune disease needing early DMARDs.
SUM: Treat to target and manage cardiovascular risk.
SRC: NICE NG100, Rheumatoid arthritis in adults: management | guidance | 2020 | https://www.nice.org.uk/guidance/ng100
SRC: British Society for Rheumatology, Guideline for the prescription and monitoring of non-biologic DMARDs | guidance | 2017 | https://www.rheumatology.org.uk/
M1#pharmacy-u13-03-q1@1: Which drug is usually first-line DMARD in RA? | Methotrexate | Paracetamol | Allopurinol | Colchicine | Codeine | Methotrexate is the anchor DMARD and usually the first one offered.
M2#pharmacy-u13-03-q2@2: What typically distinguishes RA from osteoarthritis? | Morning stiffness over 30 minutes and swollen small joints | Pain mainly after activity, eased by rest | Creaking in the knees with bony enlargement | Pain in a single large weight-bearing joint | Stiffness lasting under 30 minutes after rest | Inflammatory joint disease causes prolonged stiffness and swelling.
M2#pharmacy-u13-03-q3@1: Why are corticosteroids used early in RA? | To control symptoms while DMARDs take effect | To cure RA if started within 3 months | As long-term maintenance instead of DMARDs | To reduce the side effects of methotrexate | To prevent infection while on biologics | DMARDs take weeks to months to work, so short steroid courses bridge the gap.

## Gout
S: Gout causes sudden severe joint pain from urate crystals. Treating attacks quickly and lowering urate long term prevent damage, and pharmacists check the medicines that trigger gout.
O: Manage acute gout and long-term urate lowering
O: Identify medicines and lifestyle factors that cause gout
T: Gout | Inflammatory arthritis caused by monosodium urate crystals in joints
T: Urate-lowering therapy (ULT) | Long-term treatment, such as allopurinol or febuxostat, lowering serum urate
H: Acute attacks (NICE NG219)
- NSAID (with PPI if needed), colchicine (adjust in renal impairment; diarrhoea is a dose-limiting effect; interactions with clarithromycin and others), or a short corticosteroid course.
- Rest, elevate, apply ice.
- Big toe is typical; a hot swollen joint may also be septic arthritis.
D: med-gout-plan
D: med-crystals
H: Long-term management
- Offer ULT (allopurinol first line, then febuxostat), using a treat-to-target strategy aiming for serum urate below 360 µmol/L (lower targets for some people).
- Start low and titrate; attacks can increase early, so colchicine or an NSAID cover is given.
- Allopurinol interacts with azathioprine and mercaptopurine (serious toxicity); stop and seek help for rash, as severe skin reactions can occur.
- **Triggers**: thiazide and loop diuretics, low-dose aspirin, ciclosporin, alcohol (especially beer), high-purine foods, sugary drinks, obesity.
- Check doses with the BNF and SPC.
D: pha-urate-t2t
D: pha-gout-triggers
K: Treat attacks with NSAIDs, colchicine or steroids; offer allopurinol treat-to-target with flare cover; review diuretics and lifestyle.
!: Starting allopurinol in someone taking azathioprine without specialist advice.
Q: Which drug is first-line urate-lowering therapy? | Allopurinol.
Q: Name two medicines that can trigger gout. | For example thiazide diuretics and low-dose aspirin.
SUM: Treat attacks promptly and lower urate long term.
SUM: Review triggering medicines and interactions.
SRC: NICE NG219, Gout: diagnosis and management | guidance | 2022 | https://www.nice.org.uk/guidance/ng219
SRC: Joint Formulary Committee, British National Formulary: gout | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u13-04-q1@1: Which joint is most typically affected in gout? | Big toe | Shoulder | Spine | Hip | Jaw | The first metatarsophalangeal joint is classic.
M2#pharmacy-u13-04-q2@2: Which interaction with allopurinol is dangerous? | Azathioprine | Paracetamol | Emollients | Loratadine | Omeprazole | Allopurinol inhibits azathioprine breakdown, causing bone marrow toxicity.
M3#pharmacy-u13-04-q3@2: Why is colchicine or an NSAID given when starting allopurinol? | Gout attacks can increase early in urate-lowering therapy | To cure the current gout attack immediately | Because allopurinol has no effect for months | To reduce the absorption of allopurinol | To prevent kidney stones forming in the first weeks | Changing urate levels mobilise crystals, triggering flares.

## Disease-modifying antirheumatic drugs
S: DMARDs control inflammatory disease but need careful monitoring. Methotrexate, in particular, causes serious harm when dosing errors happen, so pharmacists have a central safety role.
O: Describe the main DMARDs, their monitoring and safety issues
O: Counsel safely on methotrexate
T: Conventional DMARD | A non-biological disease-modifying drug such as methotrexate, sulfasalazine, leflunomide or hydroxychloroquine
T: Shared care | An agreement where a specialist starts a medicine and primary care continues prescribing and monitoring
H: The main DMARDs
- **Methotrexate**: once weekly; folic acid on a different day; monitor FBC, LFTs and renal function; avoid trimethoprim and co-trimoxazole; report sore throat, bruising, mouth ulcers, breathlessness.
- **Sulfasalazine**: blood disorders, orange urine, staining of contact lenses; monitoring.
- **Leflunomide**: liver toxicity, raised blood pressure; long half-life; washout needed before pregnancy.
- **Hydroxychloroquine**: retinal toxicity; eye screening after 5 years (sooner if risk factors), following Royal College of Ophthalmologists guidance.
D: pha-dmard-watch
H: Methotrexate safety
- Fatal overdoses have followed daily instead of weekly dosing.
- Use a single tablet strength (2.5 mg only, as illustrative standard practice); record the day of the week; provide a patient booklet and monitoring record.
- Check blood results before supplying, following shared care and BNF advice.
- Avoid live vaccines; contraception required because of teratogenicity.
D: pha-mtx-safety
D: nurs-methotrexate-week
K: DMARDs need regular blood monitoring; methotrexate is weekly with folic acid on another day and one tablet strength; check results before supply.
!: Supplying methotrexate labelled "take 4 tablets daily".
Q: How often is methotrexate taken for arthritis? | Once a week.
Q: What monitoring does hydroxychloroquine need? | Eye screening for retinal toxicity.
SUM: DMARDs control disease but need monitoring.
SUM: Methotrexate dosing errors can be fatal.
SRC: British Society for Rheumatology, Guideline for the prescription and monitoring of non-biologic DMARDs | guidance | 2017 | https://www.rheumatology.org.uk/
SRC: MHRA, Drug Safety Update: methotrexate once-weekly for autoimmune diseases, new measures to reduce risk of fatal overdose | guidance | 2020-09 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u13-05-q1@1: How often is methotrexate usually taken for rheumatoid arthritis? | Once a week | Twice a day | Every 4 hours | Once a month | Once a year | It's taken once weekly; accidental daily dosing has caused fatal toxicity.
M2#pharmacy-u13-05-q2@2: Which antibiotic should be avoided with methotrexate? | Trimethoprim | Amoxicillin | Flucloxacillin | Nitrofurantoin | Doxycycline | Trimethoprim adds to antifolate effects, causing bone marrow toxicity.
M3#pharmacy-u13-05-q3@1: Which DMARD needs regular eye screening? | Hydroxychloroquine | Methotrexate | Sulfasalazine | Leflunomide | Mycophenolate mofetil | Hydroxychloroquine can cause retinal toxicity.

## Eczema
S: Atopic eczema causes itchy, dry, inflamed skin and is very common in children. Emollients and the right strength of topical corticosteroid, used correctly, control most eczema.
O: Manage atopic eczema with emollients and topical corticosteroids
O: Recognise infected eczema and when to refer
T: Emollient | A moisturiser that softens skin and reduces water loss, used liberally and frequently
T: Fingertip unit | The amount of cream from the tip of an adult finger to the first crease, covering two adult palm areas
H: Treatment
- **Emollients**: the foundation; use generously several times a day and as soap substitutes; prescribe large quantities.
- **Topical corticosteroids**: match potency to severity and site (mild for the face, moderate to potent for the body in flares); apply thinly using fingertip units, typically once or twice daily.
- **Topical calcineurin inhibitors** (tacrolimus, pimecrolimus) for difficult areas, under specialist or experienced prescribers.
- **Antihistamines** don't treat eczema itch routinely; sedating ones may help sleep in short courses.
D: pha-eczema-steps
D: med-steroid-ladder
H: Safety and referral
- **Fire risk**: emollients soak into fabrics and make them highly flammable, including paraffin-free products (MHRA): don't smoke or go near flames.
- **Topical steroid withdrawal** reactions can occur after long-term use (MHRA).
- **Infected eczema**: weeping, crusting, worsening; eczema herpeticum (painful clustered blisters, fever) is an emergency.
- OTC hydrocortisone isn't for the face, eyes, broken skin or children under 10 without prescription.
D: pha-eczema-safety
K: Emollients liberally, topical steroids by potency and fingertip units; warn about fire risk; refer infection and eczema herpeticum.
!: Advising someone to use emollient "sparingly" so it lasts longer.
Q: What is a fingertip unit? | Cream from the fingertip to the first crease, covering two adult palm areas.
Q: Why warn people about emollients and fire? | Emollient residue makes fabrics highly flammable.
SUM: Emollients and correctly used topical steroids control most eczema.
SUM: Recognise infection and refer eczema herpeticum urgently.
SRC: NICE CG57, Atopic eczema in under 12s: diagnosis and management | guidance | 2023 | https://www.nice.org.uk/guidance/cg57
SRC: MHRA, Drug Safety Update: emollients and risk of severe and fatal burns | guidance | 2018-12 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u13-06-q1@1: What is the foundation of eczema treatment? | Emollients | Oral antibiotics | Antihistamines | Oral steroids | Soap | Emollients restore the skin barrier and reduce flares and steroid use.
M2#pharmacy-u13-06-q2@2: What does a child with eczema, painful clustered blisters and fever need? | Urgent medical assessment for eczema herpeticum | A more greasy emollient applied more often | A sedating antihistamine to reduce scratching | Hydrocortisone 1% cream twice daily for a week | Bath additive and wet wraps for the itching | Eczema herpeticum is a herpes infection needing urgent antivirals.
M2#pharmacy-u13-06-q3@1: Which warning applies to all emollients? | Fabric soaked in emollient is flammable | They stop working if used too often | They must not be used with topical steroids | They should be applied before bathing | They should be rubbed in until fully absorbed | Emollient residue on fabric is a fire hazard.

## Psoriasis
S: Psoriasis is a long-term immune-mediated skin disease with raised, scaly plaques. It's linked to arthritis, cardiovascular disease and depression, so care looks beyond the skin.
O: Describe topical and systemic treatment of psoriasis
O: Recognise comorbidities linked to psoriasis
T: Plaque psoriasis | The commonest type, with well-defined red plaques with silvery scale
T: Psoriatic arthritis | An inflammatory arthritis affecting some people with psoriasis
H: Topical treatment (NICE CG153)
- Emollients for scaling and comfort.
- **Trunk and limbs**: a potent corticosteroid plus a vitamin D analogue (such as calcipotriol), applied separately or combined, for a set period, then review.
- **Scalp**: potent corticosteroid; shampoos and descaling agents.
- **Face and flexures**: mild steroids for short periods or calcineurin inhibitors.
- Coal tar and dithranol in some settings.
D: pha-psoriasis-site
D: med-eczema-psoriasis
H: Beyond topical treatment
- **Phototherapy** and **systemic treatments** (methotrexate, ciclosporin, acitretin, then biologics) under dermatology specialists.
- Acitretin is teratogenic: a pregnancy prevention programme applies, and pregnancy must be avoided for 3 years after stopping.
- Screen for psoriatic arthritis, cardiovascular risk and depression.
- Lithium, beta-blockers and stopping oral steroids can worsen psoriasis.
D: pha-psoriasis-worsen
K: Use potent steroids with vitamin D analogues for plaques; systemic and biologic treatments are specialist; screen for arthritis, cardiovascular risk and depression.
!: Ignoring joint pain in someone with psoriasis.
Q: What topical combination is used for trunk and limb plaques? | A potent corticosteroid with a vitamin D analogue.
Q: Name a medicine that can worsen psoriasis. | For example lithium or beta-blockers.
SUM: Topical steroids and vitamin D analogues treat most plaques.
SUM: Psoriasis has important comorbidities.
SRC: NICE CG153, Psoriasis: assessment and management | guidance | 2017 | https://www.nice.org.uk/guidance/cg153
SRC: MHRA, Drug Safety Update: oral retinoid medicines, revised and simplified pregnancy prevention educational materials | guidance | 2019-06 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u13-07-q1@1: Which topical drug is a vitamin D analogue? | Calcipotriol | Clobetasol | Hydrocortisone | Clotrimazole | Fusidic acid | Calcipotriol is used with steroids in psoriasis.
M2#pharmacy-u13-07-q2@2: Which condition should be screened for in psoriasis? | Psoriatic arthritis | Rheumatoid arthritis | Coeliac disease | Type 1 diabetes | Asthma | Up to a third of people develop inflammatory arthritis.
M3#pharmacy-u13-07-q3@2: Which psoriasis treatment requires pregnancy prevention for 3 years after stopping? | Acitretin | Calcipotriol | Methotrexate topical | Coal tar | Emollient | Acitretin is teratogenic and persists in the body for a long time.

## Acne
S: Acne affects most teenagers and many adults, and can cause scarring and distress. Topical treatments, oral antibiotics and isotretinoin are used in a stepped approach.
O: Describe the stepped treatment of acne vulgaris
O: Counsel on isotretinoin safety and the pregnancy prevention programme
T: Comedones | Blackheads (open) and whiteheads (closed), the primary acne lesions
T: Isotretinoin | An oral retinoid for severe acne, highly teratogenic, prescribed only under specialist supervision
H: Treatment (NICE NG198)
- Mild to moderate: a 12-week course of a topical combination, such as adapalene with benzoyl peroxide, or topical clindamycin with benzoyl peroxide.
- Moderate to severe: a topical treatment plus an oral tetracycline (doxycycline or lymecycline), reviewed at 12 weeks; avoid antibiotic monotherapy; limit to 6 months.
- OTC: benzoyl peroxide; counsel about irritation and bleaching fabric.
- Combined oral contraceptives can help some women.
D: pha-acne-ladder
H: Isotretinoin
- For severe acne under consultant dermatologists.
- **Pregnancy prevention programme**: highly teratogenic; pregnancy testing and effective contraception.
- **Psychiatric effects**: depression, suicidal thoughts; MHRA strengthened monitoring, including two prescriber agreement for under 18s.
- Dry skin and lips, raised lipids and liver enzymes.
D: pha-isotretinoin-risks
D: med-teratogens
K: Treat acne stepwise with topical combinations and time-limited oral tetracyclines; isotretinoin is specialist with pregnancy prevention and mental health monitoring.
!: Supplying an oral antibiotic for acne without a topical agent.
Q: How long should a course of acne treatment be tried before review? | 12 weeks.
Q: Name two safety concerns with isotretinoin. | Teratogenicity and psychiatric effects.
SUM: Acne treatment is stepped and time-limited.
SUM: Isotretinoin needs strict safety monitoring.
SRC: NICE NG198, Acne vulgaris: management | guidance | 2021 | https://www.nice.org.uk/guidance/ng198
SRC: MHRA, Drug Safety Update: isotretinoin, introduction of new safety measures | guidance | 2023-10 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u13-08-q1@1: Which OTC product treats mild acne? | Benzoyl peroxide | Hydrocortisone | Miconazole | Permethrin | Aciclovir | Benzoyl peroxide is antibacterial and keratolytic.
M2#pharmacy-u13-08-q2@2: Why shouldn't oral antibiotics be used alone for acne? | It increases resistance; combine with a topical agent | They don't work for inflammatory acne lesions | They are only licensed for use in adults over 25 | They must be taken for a minimum of two years | They work only when used with isotretinoin | Combining with benzoyl peroxide or retinoids reduces resistance.
M2#pharmacy-u13-08-q3@1: Which psychiatric effect is a concern with isotretinoin? | Depression and suicidal thoughts | Mania and grandiosity | Obsessive-compulsive symptoms | Visual hallucinations | Panic attacks | Depression and suicidal thoughts have been reported, so mood is monitored throughout.

## Skin infections and infestations
S: Many skin infections and infestations are treated in pharmacies, including fungal infections, cold sores, warts, scabies and head lice. Correct product choice and application make the difference.
O: Manage common skin infections and infestations in pharmacy
O: Advise on correct application to prevent treatment failure
T: Scabies | Infestation with the Sarcoptes scabiei mite, causing intense itching, worse at night
T: Pediculosis capitis | Head lice infestation
H: Infestations
- **Scabies**: permethrin 5% cream to the whole body (including scalp in some groups) from neck down, left on for 8 to 12 hours, repeated after 7 days; treat all household and close contacts at the same time; wash bedding; itching can continue for weeks.
- **Head lice**: treat only if live lice are found; dimeticone or other physical treatments, or wet combing; repeat as directed.
D: pha-scabies-plan
D: med-viral-fungal-skin
H: Other infections
- **Cold sores**: aciclovir cream at the first tingle; refer frequent or severe, and in people who are immunocompromised.
- **Warts and verrucae**: salicylic acid or cryotherapy; avoid on face and in diabetes or poor circulation.
- **Fungal infections**: terbinafine or azoles (see School 11).
- Check product labels, the BNF and SPC for ages and application.
- Pregnancy, breastfeeding and young children need specific product choices: check the label and refer if unsure.
D: pha-skin-otc
K: Treat scabies with permethrin for the whole body and all contacts, and head lice only if live lice are seen; avoid wart treatments in diabetes.
!: Treating only the person with scabies and not their household.
Q: How often is permethrin applied for scabies? | Twice, 7 days apart.
Q: When should head lice be treated? | Only if live lice are found.
SUM: Correct application and treating contacts prevent failure.
SUM: Refer people at risk of complications.
SRC: NICE CKS, Scabies | guidance | 2024 | https://cks.nice.org.uk/topics/scabies/
SRC: NICE CKS, Head lice | guidance | 2024 | https://cks.nice.org.uk/topics/head-lice/
M1#pharmacy-u13-09-q1@1: Which treatment is first line for scabies? | Permethrin cream | Hydrocortisone cream | Aciclovir cream | Benzoyl peroxide | Clotrimazole cream | Permethrin 5% cream kills the scabies mite and its eggs.
M2#pharmacy-u13-09-q2@2: Which person shouldn't use OTC salicylic acid for a verruca? | Someone with diabetes | A healthy teenager | A swimmer | A 30-year-old | A child over 4 with a plantar wart | Poor sensation and circulation risk ulceration.
M3#pharmacy-u13-09-q3@2: A family has scabies in one child. What's right? | Treat all household members at the same time | Treat only the child | Treat the child twice daily for a month | Wait for symptoms in others | Use antibiotics | Untreated contacts reinfest the treated person.

## Eye conditions
S: Many eye problems are minor, but some threaten sight. Pharmacists treat conjunctivitis and dry eye, advise on drops and contact lenses, and recognise red flags.
O: Manage common minor eye conditions in pharmacy
O: Identify eye red flags needing urgent referral
T: Conjunctivitis | Inflammation of the conjunctiva, caused by infection or allergy
T: Glaucoma | Optic nerve damage, usually with raised eye pressure, treated with drops such as latanoprost and timolol
H: Minor conditions
- **Bacterial conjunctivitis**: usually self-limiting; chloramphenicol drops or ointment OTC for adults and children over 2; stop contact lenses.
- **Allergic conjunctivitis**: sodium cromoglicate or antihistamine drops.
- **Dry eye**: lubricants (preservative-free for frequent use).
- **Applying drops**: wash hands, pull down the lower lid, avoid touching the eye; wait 5 minutes between different drops.
- **Glaucoma drops**: timolol can be absorbed systemically and worsen asthma or slow the heart.
D: pha-eye-minor
D: pha-eye-drop-steps
H: Red flags
- Pain, reduced vision, light sensitivity, a red eye in a contact lens wearer, trauma or chemical injury, a fixed or abnormal pupil, or symptoms after eye surgery: urgent referral.
- **Acute angle-closure glaucoma**: severe pain, red eye, haloes, nausea: emergency.
- Chloramphenicol OTC isn't for children under 2, people with glaucoma, or after eye surgery: check the product licence.
- Eye drops are best discarded 4 weeks after opening unless the label says otherwise.
D: pha-eye-urgent
D: med-red-eye
K: Treat simple conjunctivitis and dry eye; teach drop technique; refer pain, reduced vision, contact lens red eye and trauma urgently.
!: Selling chloramphenicol to a contact lens wearer with a painful red eye.
Q: Name three eye red flags. | For example pain, reduced vision and light sensitivity.
Q: Why can timolol eye drops affect asthma? | They're absorbed systemically and block beta-receptors in the lungs.
SUM: Many eye conditions can be treated in pharmacy.
SUM: Red flags need urgent referral.
SRC: NICE CKS, Conjunctivitis: infective | guidance | 2024 | https://cks.nice.org.uk/topics/conjunctivitis-infective/
SRC: College of Optometrists, Clinical management guidelines | guidance | 2025 | https://www.college-optometrists.org/
M1#pharmacy-u13-10-q1@1: What is the OTC antibiotic for bacterial conjunctivitis? | Chloramphenicol | Amoxicillin | Trimethoprim | Fusidic acid tablets | Clarithromycin | Chloramphenicol drops are available OTC for adults and children over 2.
M2#pharmacy-u13-10-q2@2: A contact lens wearer has a painful red eye with reduced vision. What's right? | Urgent same-day referral | Chloramphenicol drops | Artificial tears | Antihistamine drops | Wait a week | Possible microbial keratitis can threaten sight.
M3#pharmacy-u13-10-q3@1: Which eye drop can worsen asthma? | Timolol | Latanoprost | Sodium cromoglicate | Hypromellose | Chloramphenicol | Timolol is a beta-blocker absorbed into the body.

## Ear conditions
S: Ear problems such as wax, otitis externa and otitis media are common in pharmacy. Choosing the right treatment and spotting red flags such as sudden hearing loss protect hearing.
O: Manage earwax, otitis externa and otitis media in pharmacy
O: Identify ear red flags needing referral
T: Otitis externa | Inflammation of the ear canal, often from swimming or trauma
T: Otitis media | Infection of the middle ear, common in children
H: Common conditions
- **Earwax**: olive oil or sodium bicarbonate drops for a few days; don't use cotton buds; refer if not resolving for irrigation or microsuction.
- **Otitis externa**: acetic acid spray OTC for mild cases (adults and children over 12); prescription drops for more severe cases; keep the ear dry.
- **Otitis media**: usually resolves within 3 days; paracetamol or ibuprofen; antibiotics only for some, following NICE NG91; acute otitis media is part of Pharmacy First in England for children aged 1 to 17.
- Ear drops with aminoglycosides are avoided if the eardrum is perforated, because of ototoxicity.
D: pha-ear-conditions
H: Red flags
- Sudden hearing loss (urgent referral), discharge with severe pain or fever, swelling behind the ear (mastoiditis), facial weakness, vertigo, or a foreign body.
- Recurrent or persistent infections, and symptoms in people who are immunocompromised or diabetic (risk of severe otitis externa).
D: pha-ear-flags
D: med-hearing-referral
K: Treat wax with oil drops, mild otitis externa with acetic acid, and otitis media mainly with analgesia; refer sudden hearing loss and severe or complicated infections.
!: Recommending cotton buds to remove earwax.
Q: What is first-line OTC treatment for earwax? | Olive oil or sodium bicarbonate drops.
Q: Why avoid aminoglycoside ear drops with a perforated eardrum? | They can cause ototoxicity.
SUM: Most ear conditions can be managed simply.
SUM: Sudden hearing loss and severe infections need urgent referral.
SRC: NICE NG91, Otitis media (acute): antimicrobial prescribing | guidance | 2018 | https://www.nice.org.uk/guidance/ng91
SRC: NICE CKS, Earwax | guidance | 2024 | https://cks.nice.org.uk/topics/earwax/
M1#pharmacy-u13-11-q1@1: Which drop softens earwax? | Olive oil | Chloramphenicol | Timolol | Hydrocortisone | Permethrin | Olive oil drops soften wax so it can clear from the ear naturally.
M2#pharmacy-u13-11-q2@2: Which ear symptom needs urgent referral? | Sudden hearing loss | Mild itch after swimming | Wax build-up | Slight blocked feeling after a cold | Itchy ear canal with dry skin | Sudden sensorineural hearing loss needs urgent treatment.
M2#pharmacy-u13-11-q3@1: How long does acute otitis media usually last? | About 3 days | About 3 weeks | About 10 days | About 1 day | About 6 weeks | Most cases resolve within about 3 days without antibiotics.
`;
