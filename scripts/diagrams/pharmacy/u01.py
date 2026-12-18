"""Pharmacy 1, the profession, professionalism and practice."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u01")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u01-01
B.mk("u01-01", "pha-pharmacist-roles", "radial", "What pharmacists do",
     "The clinical and legal check before supply is only one part of the job.",
     "The pharmacist in the centre with five arms: the clinical and legal check before supply; advice on medicines, minor illness and self-care; medication review and stopping medicines that aren't helping; independent prescribing; leading medicines safety, manufacture, supply, research and education.",
     ["Clinical and legal check.", "Advice and self-care.", "Medication review.", "Prescribing.", "Safety, supply, research."],
     terms=["clinical and legal check", "self-care", "Review medicines", "independent prescribers", "medicines safety"],
     count=6, inward=False, centre={"label": "Pharmacist"},
     arms=spread([{"label": "Clinical + legal check"}, {"label": "Advice", "note": "minor illness, self-care"}, {"label": "Medication review", "note": "stop what isn't helping"},
                  {"label": "Prescribing"}, {"label": "Safety, supply", "note": "research, education"}]))

B.mk("u01-01", "pha-where-pharmacists-work", "blocks", "Where pharmacists work",
     "Since the GPhC's 2021 education standards, pharmacists register ready to prescribe.",
     "Six settings: community pharmacy; GP practices; hospitals; care homes; mental health services; industry, academia and regulation.",
     ["Community.", "GP practice.", "Hospital.", "Care homes.", "Mental health.", "Industry, academia, regulation."],
     terms=["Community pharmacies", "GP practices", "hospitals", "care homes", "mental health services", "academia"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Community pharmacy", "note": "PGDs, new medicines", "col": 0, "row": 0, "colour": "a1"},
             {"label": "GP practice", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Hospital", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Care homes", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Mental health", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Industry, academia, regulation", "col": 2, "row": 1, "colour": "muted"}])

# u01-02
B.mk("u01-02", "pha-sectors", "blocks", "The sectors and what each does",
     "Community pharmacy is often the most accessible health professional.",
     "Five sectors. Community: dispensing, advice, minor illness, NHS services. Hospital: ward clinical pharmacy, reconciliation on admission and discharge, specialist and aseptic services. GP and primary care networks: structured medication reviews, long-term conditions. Care homes and mental health: complex needs. Industry, regulation, academia, armed forces.",
     ["Community.", "Hospital.", "GP and PCNs.", "Care homes, mental health.", "Industry, regulation, academia."],
     terms=["Community pharmacy", "Hospital pharmacy", "medicines reconciliation", "structured medication reviews", "aseptic"],
     cols=5, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Community", "note": "dispensing, minor illness, services", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Hospital", "note": "wards, reconciliation, aseptic", "col": 1, "row": 0, "colour": "a2"},
             {"label": "GP, PCN", "note": "SMRs, long-term conditions", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Care homes, MH", "note": "complex needs", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Industry, academia", "note": "quality, regulation, research", "col": 4, "row": 0, "colour": "muted"}])

B.mk("u01-02", "pha-transitions", "process", "Where medicines errors cluster",
     "Discharge referral to community pharmacy closes the most dangerous gap.",
     "A chain of transitions: home; admission (medicines reconciliation); hospital stay; discharge (changes explained); referral to the community pharmacy for follow-up. Errors cluster at each move between settings.",
     ["Admission: reconcile.", "Discharge: explain changes.", "Refer to community pharmacy."],
     terms=["admission, discharge, transfer to a care home", "Discharge services refer people"],
     kind="chain", end="errors cluster at every handover",
     steps=[{"label": "Home"}, {"label": "Admission", "note": "reconcile"}, {"label": "Ward"}, {"label": "Discharge", "note": "explain changes"}, {"label": "Community pharmacy", "note": "follow up"}])

# u01-03
B.mk("u01-03", "pha-team", "blocks", "The pharmacy team",
     "Pharmacy technicians have been registered professionals since 2011.",
     "Four roles. Pharmacists: overall clinical and professional responsibility. Pharmacy technicians: dispensing, accuracy checking, reconciliation, managing teams. Dispensing and medicines counter assistants: trained support staff. Students and foundation trainees: learning under supervision.",
     ["Pharmacist: overall responsibility.", "Technician: registered since 2011.", "Assistants: approved training.", "Trainees: supervised."],
     terms=["Pharmacists", "Pharmacy technicians", "since 2011", "Dispensing assistants", "foundation trainees"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Pharmacist", "note": "clinical, professional responsibility", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Technician", "note": "registered; accuracy checking", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Assistants", "note": "dispensing, counter; approved training", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Trainees", "note": "supervised", "col": 3, "row": 0, "colour": "muted"}])

B.mk("u01-03", "pha-delegation-split", "blocks", "Who is accountable when a task is delegated",
     "Delegation shares the work, not the decision.",
     "Two columns. The person delegating is accountable for the decision to delegate: is this person trained and competent, and is there an SOP? The person accepting is accountable for doing the task properly and saying if they can't.",
     ["Delegator: the decision.", "Accepter: the task."],
     terms=["Delegate only to someone with the training and competence", "accountable for the decision to delegate", "accountable for doing the task properly", "SOPs"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Person delegating", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Person accepting", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Accountable for the decision", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Accountable for the task", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Trained? competent? SOP?", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Do it properly; say if you can't", "col": 1, "row": 2, "colour": "a3"}])

# u01-04
B.mk("u01-04", "pha-gphc-functions", "radial", "What the GPhC does",
     "Established under the Pharmacy Order 2010, it regulates in the public interest.",
     "The GPhC in the centre with five arms: sets standards; keeps the register (registration assessment, annual renewal and revalidation); inspects registered pharmacies; investigates concerns and fitness to practise; approves education and training courses.",
     ["Standards.", "Register.", "Inspection.", "Fitness to practise.", "Education."],
     terms=["Sets standards", "Maintains the register", "Inspects registered pharmacies", "fitness to practise", "Approves education and training courses"],
     count=6, inward=False, centre={"label": "GPhC", "note": "public interest"},
     arms=spread([{"label": "Standards"}, {"label": "Register", "note": "renewal, revalidation"}, {"label": "Inspects pharmacies"},
                  {"label": "Fitness to practise"}, {"label": "Approves courses"}]))

B.mk("u01-04", "pha-regulator-or-body", "blocks", "Regulator or professional body?",
     "The GPhC protects the public; it doesn't represent pharmacists.",
     "Three bodies. GPhC: regulator in Great Britain, in the public interest. RPS: professional leadership, guidance such as Medicines, Ethics and Practice, and support. PSNI: regulates pharmacy in Northern Ireland.",
     ["GPhC: regulator.", "RPS: professional body.", "PSNI: Northern Ireland."],
     terms=["GPhC", "Pharmacy Order 2010", "RPS", "Medicines, Ethics and Practice", "PSNI"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "GPhC", "note": "regulator (GB); public interest", "col": 0, "row": 0, "colour": "a1"},
             {"label": "RPS", "note": "professional body; MEP guide", "col": 1, "row": 0, "colour": "a3"},
             {"label": "PSNI", "note": "regulator in Northern Ireland", "col": 2, "row": 0, "colour": "a2"}])

# u01-05
B.mk("u01-05", "pha-nine-standards", "blocks", "The nine standards for pharmacy professionals",
     "They apply at all times, including outside work.",
     "Nine standards: person-centred care; partnership; communication; knowledge and skills; professional judgement; professional behaviour; confidentiality and privacy; speaking up; leadership.",
     ["Person-centred.", "Partnership.", "Communication.", "Knowledge.", "Judgement.", "Behaviour.", "Confidentiality.", "Speak up.", "Leadership."],
     terms=["person-centred care", "partnership", "Communicate effectively", "professional judgement", "confidentiality and privacy", "Speak up", "leadership"],
     cols=3, rows=3, cover=True, rowH=64,
     blocks=[{"label": "1 Person-centred care", "col": 0, "row": 0, "colour": "a1"},
             {"label": "2 Partnership", "col": 1, "row": 0, "colour": "a1"},
             {"label": "3 Communication", "col": 2, "row": 0, "colour": "a1"},
             {"label": "4 Knowledge, skills", "col": 0, "row": 1, "colour": "a3"},
             {"label": "5 Professional judgement", "col": 1, "row": 1, "colour": "a3"},
             {"label": "6 Professional behaviour", "col": 2, "row": 1, "colour": "a3"},
             {"label": "7 Confidentiality, privacy", "col": 0, "row": 2, "colour": "a4"},
             {"label": "8 Speak up", "col": 1, "row": 2, "colour": "a4"},
             {"label": "9 Leadership", "col": 2, "row": 2, "colour": "a4"}])

B.mk("u01-05", "pha-standards-uses", "blocks", "Where the standards are used",
     "If law and standards seem to diverge: act in the person's best interests within the law.",
     "Three uses: revalidation (reflecting on how you meet them); employers' policies; GPhC decisions when concerns arise.",
     ["Revalidation.", "Employers' policies.", "Concerns."],
     terms=["revalidation", "employers' policies", "concerns arise", "best interests within the law"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Revalidation", "note": "reflect against them", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Employers", "note": "policies built on them", "col": 1, "row": 0, "colour": "a1"},
             {"label": "GPhC", "note": "judging concerns", "col": 2, "row": 0, "colour": "a2"}])

# u01-06
B.mk("u01-06", "pha-person-centred", "radial", "Person-centred care in practice",
     "Supporting an informed decision includes supporting a decision not to take a medicine.",
     "The person in the centre with five arms: what matters to them and what they want from treatment; what they understand; dignity, privacy, culture and religion (gelatin, alcohol, Ramadan fasting); adapting communication and formulation (swallowing, sight loss); informed decisions, including declining.",
     ["What matters.", "What they understand.", "Culture and religion.", "Adapt formulation.", "Informed choice."],
     terms=["what matters to the person", "gelatin", "Ramadan", "swallowing difficulties", "informed decisions"],
     count=6, centre={"label": "The person"},
     arms=spread([{"label": "What matters"}, {"label": "Understanding"}, {"label": "Culture, faith", "note": "gelatin, Ramadan"},
                  {"label": "Adapt", "note": "swallowing, sight"}, {"label": "Informed choice", "note": "incl. declining"}]))

B.mk("u01-06", "pha-not-taken", "blocks", "Why ask about adherence",
     "Around a third to a half of medicines for long-term conditions aren't taken as intended.",
     "One third to one half of long-term medicines aren't taken as intended. A person-centred conversation uncovers the reasons: side effects; beliefs about the medicine; practical problems.",
     ["1/3 to 1/2 not taken as intended.", "Side effects.", "Beliefs.", "Practical problems."],
     terms=["a third to a half", "side effects, beliefs and practical problems"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "⅓ to ½ of long-term medicines not taken as intended", "col": 0, "row": 0, "cs": 3, "colour": "a2"},
             {"label": "Side effects", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Beliefs", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Practical problems", "col": 2, "row": 1, "colour": "a4"}])

# u01-07
B.mk("u01-07", "pha-ice", "blocks", "Ideas, concerns, expectations",
     "Unspoken concerns are a common reason advice isn't followed.",
     "Three questions. Ideas: what do you think is causing this? Concerns: what worries you about it? Expectations: what were you hoping we could do?",
     ["Ideas.", "Concerns.", "Expectations."],
     terms=["ideas, concerns and expectations", "what the person thinks is wrong", "what worries them"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Ideas", "note": "What do you think is going on?", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Concerns", "note": "What worries you about it?", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Expectations", "note": "What were you hoping for?", "col": 2, "row": 0, "colour": "a3"}])

B.mk("u01-07", "pha-consult-flow", "process", "A consultation, start to finish",
     "Open first, then narrow.",
     "A chain: open questions (tell me about…); closed questions to clarify; explore ideas, concerns and expectations; explain in small chunks; check with teach-back; safety-net.",
     ["Open.", "Clarify.", "ICE.", "Chunk.", "Teach-back.", "Safety-net."],
     terms=["open questions", "closed questions", "small chunks", "teach-back", "Safety-net"],
     kind="chain", end="safety-net: what to watch for, when to seek help",
     steps=[{"label": "Open questions"}, {"label": "Closed to clarify"}, {"label": "ICE"}, {"label": "Explain in chunks"}, {"label": "Teach-back"}])

# u01-08
B.mk("u01-08", "pha-plain-words", "blocks", "Say this, not that",
     "Numbers are hardest: check them with the person.",
     "Pairs. Say 'twice a day', not 'bd'. Say 'only when you need it', not 'PRN'. Say 'take two 5 mL spoonfuls', not '10 mL'. Say 'every 4 to 6 hours, no more than 4 times in 24 hours', then check it back.",
     ["Twice a day, not bd.", "When needed, not PRN.", "Two 5 mL spoons, not 10 mL.", "Check dosing intervals back."],
     terms=["PRN", "bd", "two 5 mL spoonfuls", "no more than 4 times in 24 hours"],
     cols=2, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=68,
     blocks=[{"label": "Say", "col": 0, "row": 0, "colour": "good"},
             {"label": "Not", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Twice a day", "col": 0, "row": 1, "colour": "good"},
             {"label": "bd", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Only when you need it", "col": 0, "row": 2, "colour": "good"},
             {"label": "PRN", "col": 1, "row": 2, "colour": "bad"},
             {"label": "Two 5 mL spoonfuls", "col": 0, "row": 3, "colour": "good"},
             {"label": "10 mL", "col": 1, "row": 3, "colour": "bad"}])

B.mk("u01-08", "pha-accessible-formats", "radial", "Adapting the format",
     "The Accessible Information Standard: ask about, record and meet communication needs (NHS England).",
     "Information in the centre with five arms: pictures and dosing charts; large print; Braille labels; audio; easy-read leaflets for people with learning disabilities.",
     ["Pictures, charts.", "Large print.", "Braille.", "Audio.", "Easy-read."],
     terms=["dosing charts", "large print", "Braille", "audio", "easy-read", "Accessible Information Standard"],
     count=6, inward=False, centre={"label": "Information", "note": "fit the person"},
     arms=spread([{"label": "Pictures, charts"}, {"label": "Large print"}, {"label": "Braille labels"}, {"label": "Audio"}, {"label": "Easy-read"}]))

# u01-09
B.mk("u01-09", "pha-capacity-laws", "blocks", "Capacity law across the UK",
     "Adults are presumed to have capacity; assess for the specific decision if in doubt.",
     "Three jurisdictions: England and Wales, Mental Capacity Act 2005; Scotland, Adults with Incapacity (Scotland) Act 2000; Northern Ireland, Mental Capacity Act (Northern Ireland) 2016.",
     ["England and Wales: MCA 2005.", "Scotland: AWI 2000.", "Northern Ireland: MCA 2016."],
     terms=["Mental Capacity Act 2005", "Adults with Incapacity (Scotland) Act 2000", "Mental Capacity Act (Northern Ireland) 2016", "presumed to have capacity"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "England, Wales", "note": "Mental Capacity Act 2005", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Scotland", "note": "Adults with Incapacity Act 2000", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Northern Ireland", "note": "Mental Capacity Act (NI) 2016", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u01-09", "pha-consent-three", "blocks", "Three tests of valid consent",
     "Material risks are those a reasonable person, or this person, would want to know (Montgomery, 2015).",
     "Voluntary: free from pressure. Informed: purpose, benefits, material risks, alternatives including doing nothing. Capacity: can understand, retain, weigh and communicate. Consent can be verbal or written, and withdrawn.",
     ["Voluntary.", "Informed.", "Capacity."],
     terms=["Voluntary", "Informed", "Capacity", "material risks", "withdrawn"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Voluntary", "note": "no pressure", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Informed", "note": "benefits, material risks, alternatives", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Capacity", "note": "understand, retain, weigh, communicate", "col": 2, "row": 0, "colour": "a4"}])

# u01-10
B.mk("u01-10", "pha-disclosure", "blocks", "When information may be shared",
     "Disclose only what's necessary, and record why.",
     "Four routes: consent (implied for direct care, explicit for most other purposes); required by law (court order, statutory reporting); public interest (to protect someone from serious harm); safeguarding concerns, shared appropriately.",
     ["Consent.", "Law.", "Public interest.", "Safeguarding."],
     terms=["implied for direct care", "required by law", "public interest", "Safeguarding concerns"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Consent", "note": "implied for direct care", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Required by law", "note": "court order, statute", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Public interest", "note": "prevent serious harm", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Safeguarding", "note": "share appropriately", "col": 3, "row": 0, "colour": "a4"}])

B.mk("u01-10", "pha-privacy-practice", "radial", "Protecting privacy in the pharmacy",
     "Health data is special category data under UK GDPR.",
     "Privacy in the centre with four arms: use the consultation room; don't discuss people where you can be overheard; keep records and devices secure; access on a need-to-know basis.",
     ["Consultation room.", "Not overheard.", "Secure records.", "Need to know."],
     terms=["private consultation rooms", "overheard", "special category data", "need-to-know"],
     count=5, inward=False, centre={"label": "Privacy"},
     arms=spread([{"label": "Consultation room"}, {"label": "Not overheard"}, {"label": "Secure records, devices"}, {"label": "Need to know"}], 45))

# u01-11
B.mk("u01-11", "pha-adjustments", "radial", "Reasonable adjustments in pharmacy",
     "The Equality Act 2010 requires them for disabled people.",
     "Reasonable adjustments in the centre with five arms: large-print labels; easy-read information; longer appointments; accessible premises; compliance aids where appropriate.",
     ["Large print.", "Easy-read.", "Longer appointments.", "Accessible premises.", "Compliance aids."],
     terms=["Reasonable adjustments", "large-print labels", "easy-read information", "longer appointments", "compliance aids"],
     count=6, inward=False, centre={"label": "Adjustments"},
     arms=spread([{"label": "Large-print labels"}, {"label": "Easy-read"}, {"label": "Longer appointments"}, {"label": "Accessible premises"}, {"label": "Compliance aids", "note": "where appropriate"}]))

# u01-12
B.mk("u01-12", "pha-judgement", "process", "Making a professional judgement",
     "Weigh the risk of not acting too.",
     "A chain: gather the facts, including what the person wants; consider the law, GPhC standards, guidance and evidence; weigh benefits and risks, including the risk of not acting; decide and act; record the decision and reasoning.",
     ["Facts.", "Law, standards, evidence.", "Weigh.", "Act.", "Record."],
     terms=["Gather the facts", "GPhC standards", "risk of not acting", "record the decision"],
     kind="chain", end="record the decision and your reasoning",
     steps=[{"label": "Facts", "note": "and their wishes"}, {"label": "Law, standards"}, {"label": "Weigh", "note": "incl. not acting"}, {"label": "Decide, act"}])

B.mk("u01-12", "pha-justify-test", "radial", "Could you justify it?",
     "\"Following instructions\" isn't a defence if the action was unsafe.",
     "Your decision in the centre with three audiences: the person; a colleague; the regulator. Ask what a reasonable, competent pharmacist would do.",
     ["The person.", "A colleague.", "The regulator."],
     terms=["reasonable, competent pharmacist", "the person, a colleague and the regulator", "Following instructions"],
     count=4, centre={"label": "My decision"},
     arms=spread([{"label": "The person"}, {"label": "A colleague"}, {"label": "The regulator"}]))

# u01-13
B.mk("u01-13", "pha-speak-up-routes", "process", "Speaking up: the routes",
     "The Public Interest Disclosure Act 1998 protects workers who make protected disclosures.",
     "A chain: line manager or superintendent pharmacist; the Freedom to Speak Up Guardian (NHS England); commissioners; the GPhC.",
     ["Line manager or superintendent.", "Speak Up Guardian.", "Commissioners.", "GPhC."],
     terms=["line manager", "superintendent pharmacist", "Freedom to Speak Up Guardian", "commissioners", "Public Interest Disclosure Act 1998"],
     kind="chain", end="keep a factual record of who you told and when",
     steps=[{"label": "Line manager", "note": "or superintendent"}, {"label": "Speak Up Guardian"}, {"label": "Commissioners"}, {"label": "GPhC"}])

B.mk("u01-13", "pha-candour", "process", "When something goes wrong",
     "Regulators' joint statement on the professional duty of candour.",
     "A chain: tell the person or carer; apologise; explain what happened and what will be done; support them; report the incident and learn.",
     ["Tell.", "Apologise.", "Explain.", "Support.", "Report and learn."],
     terms=["apologise", "explain what happened", "Report the incident", "duty of candour"],
     kind="chain",
     steps=[{"label": "Tell"}, {"label": "Apologise"}, {"label": "Explain", "note": "and what next"}, {"label": "Support"}, {"label": "Report, learn"}])

# u01-14
B.mk("u01-14", "pha-error-defences", "blocks", "Latent weaknesses and their defences",
     "Change the system, not just the person.",
     "Pairs. Look-alike, sound-alike names: separate them on the shelf and use tall man lettering. Similar packaging: check the medicine against the prescription at several points. Interruptions while checking: protected checking time. Human error: barcode scanning. Repeated near misses: report and review for patterns.",
     ["LASA: separate, tall man.", "Packaging: multiple checks.", "Interruptions: protected time.", "Barcode scanning.", "Report near misses."],
     terms=["look-alike, sound-alike", "tall man", "barcode scanning", "near misses", "interruptions"],
     cols=2, rows=5, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Weakness", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Defence", "col": 1, "row": 0, "colour": "good"},
             {"label": "Look-alike, sound-alike", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Separate; tall man lettering", "col": 1, "row": 1, "colour": "good"},
             {"label": "Similar packaging", "col": 0, "row": 2, "colour": "bad"},
             {"label": "Check at several points; barcode", "col": 1, "row": 2, "colour": "good"},
             {"label": "Interruptions", "col": 0, "row": 3, "colour": "bad"},
             {"label": "Protected checking", "col": 1, "row": 3, "colour": "good"},
             {"label": "Hidden patterns", "col": 0, "row": 4, "colour": "bad"},
             {"label": "Report near misses", "col": 1, "row": 4, "colour": "good"}])

B.mk("u01-14", "pha-tall-man", "blocks", "Tall man lettering",
     "Capitals highlight the letters that differ, so the eye stops on them.",
     "Three classic pairs written in tall man lettering: predniSOLONE and predniSONE; hydrALAZINE and hydrOXYzine; chlorproMAZINE and chlorproPAMIDE.",
     ["predniSOLONE / predniSONE.", "hydrALAZINE / hydrOXYzine.", "chlorproMAZINE / chlorproPAMIDE."],
     terms=["tall man", "look-alike, sound-alike"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "predniSOLONE", "col": 0, "row": 0, "colour": "a1"},
             {"label": "predniSONE", "col": 1, "row": 0, "colour": "a2"},
             {"label": "hydrALAZINE", "col": 0, "row": 1, "colour": "a1"},
             {"label": "hydrOXYzine", "col": 1, "row": 1, "colour": "a2"},
             {"label": "chlorproMAZINE", "col": 0, "row": 2, "colour": "a1"},
             {"label": "chlorproPAMIDE", "col": 1, "row": 2, "colour": "a2"}])

# u01-15
B.mk("u01-15", "pha-evidence-sources", "blocks", "Where to find evidence",
     "Guidelines synthesise evidence with cost-effectiveness for the NHS.",
     "Five sources: NICE guidance (SIGN in Scotland); Cochrane reviews; the BNF; the SPC; databases such as PubMed.",
     ["NICE, SIGN.", "Cochrane.", "BNF.", "SPC.", "PubMed."],
     terms=["NICE guidance", "Cochrane reviews", "the BNF", "the SPC", "PubMed"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "NICE / SIGN", "note": "guidelines", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Cochrane", "note": "systematic reviews", "col": 1, "row": 0, "colour": "a2"},
             {"label": "BNF", "note": "doses, cautions", "col": 2, "row": 0, "colour": "a3"},
             {"label": "SPC", "note": "licensed product", "col": 3, "row": 0, "colour": "a4"},
             {"label": "PubMed", "note": "primary studies", "col": 4, "row": 0, "colour": "muted"}])

# u01-16
B.mk("u01-16", "pha-revalidation", "blocks", "GPhC revalidation, every year",
     "Submitted with annual renewal; keep records anonymised.",
     "Three record types: four CPD records, at least two of them planned learning; one peer discussion with someone who understands your practice; one reflective account on how you meet the standards.",
     ["4 CPD (≥2 planned).", "1 peer discussion.", "1 reflective account."],
     terms=["Four CPD records", "two of them planned", "peer discussion", "reflective account", "annual renewal"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "4 CPD records", "note": "at least 2 planned", "col": 0, "row": 0, "colour": "a1"},
             {"label": "1 peer discussion", "note": "someone who knows your practice", "col": 1, "row": 0, "colour": "a3"},
             {"label": "1 reflective account", "note": "against the standards", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u01-16", "pha-rolfe", "process", "Rolfe: What? So what? Now what?",
     "End every reflection with a specific change.",
     "A chain of three questions: What happened? So what does it mean, and what did I learn? Now what will I do differently?",
     ["What?", "So what?", "Now what?"],
     terms=["Rolfe", "What? So what? Now what?"],
     kind="chain",
     steps=[{"label": "What?", "note": "what happened"}, {"label": "So what?", "note": "what it means"}, {"label": "Now what?", "note": "what I'll change"}])

B.mk("u01-16", "pha-planned-unplanned", "blocks", "Planned or unplanned CPD",
     "Both should show the impact on your practice.",
     "Two columns. Planned: starts from a learning need you identified. Unplanned: starts from something that happened in practice. Both end with impact on practice.",
     ["Planned: from a learning need.", "Unplanned: from an event.", "Both: show impact."],
     terms=["planned CPD record", "learning need", "unplanned one", "impact on your practice"],
     cols=2, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Planned", "note": "starts from a learning need", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Unplanned", "note": "starts from something that happened", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Both: show the impact on practice", "col": 0, "row": 1, "cs": 2, "colour": "good"}])

# u01-17
B.mk("u01-17", "pha-four-nations", "blocks", "Who commissions services",
     "Health is devolved: services and names differ across the UK.",
     "Four nations. England: NHS England and integrated care boards. Scotland: territorial NHS boards. Wales: local health boards. Northern Ireland: health and social care trusts with the Department of Health.",
     ["England: ICBs.", "Scotland: NHS boards.", "Wales: health boards.", "NI: HSC trusts."],
     terms=["integrated care boards", "territorial NHS boards", "local health boards", "health and social care trusts"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "England", "note": "NHS England, ICBs", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Scotland", "note": "NHS boards", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Wales", "note": "local health boards", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Northern Ireland", "note": "HSC trusts", "col": 3, "row": 0, "colour": "a4"}])

B.mk("u01-17", "pha-england-tiers", "blocks", "Community pharmacy services in England",
     "Specifications change: check the current versions.",
     "Three tiers. Essential: dispensing, repeat dispensing, signposting, healthy living. Advanced: Pharmacy First, New Medicine Service, Discharge Medicines Service, contraception, blood pressure checks. Locally commissioned services. Scotland has Pharmacy First Scotland and MCR; Wales the Clinical Community Pharmacy Service.",
     ["Essential.", "Advanced.", "Locally commissioned."],
     terms=["essential services", "advanced services", "Pharmacy First", "New Medicine Service", "Discharge Medicines Service"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Essential", "note": "dispensing, repeat, signposting, healthy living", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Advanced", "note": "Pharmacy First, NMS, DMS, contraception, BP", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Local", "note": "commissioned locally", "col": 2, "row": 0, "colour": "a4"}])

# u01-18
B.mk("u01-18", "pha-public-health", "radial", "Public health in the pharmacy",
     "Healthy Living Pharmacies have trained health champions.",
     "Pharmacy public health in the centre with six arms: vaccinations; stop smoking; sexual health and emergency contraception; needle and syringe programmes; blood pressure checks and case finding; weight and alcohol advice.",
     ["Vaccination.", "Stop smoking.", "Sexual health.", "Needle exchange.", "BP case finding.", "Weight, alcohol."],
     terms=["Vaccinations", "Stop smoking", "emergency contraception", "needle and syringe programmes", "Blood pressure checks", "Healthy Living Pharmacy"],
     count=7, inward=False, centre={"label": "Public health"},
     arms=spread([{"label": "Vaccination"}, {"label": "Stop smoking"}, {"label": "Sexual health", "note": "EC"}, {"label": "Needle, syringe"},
                  {"label": "BP checks", "note": "case finding"}, {"label": "Weight, alcohol"}]))

B.mk("u01-18", "pha-vba", "process", "Very brief advice on smoking",
     "Under a minute; explore the person's own reasons rather than lecturing.",
     "A chain: ask about smoking; advise that stopping with support works best; act by referring or offering support.",
     ["Ask.", "Advise.", "Act."],
     terms=["ask, advise, act", "under a minute", "Making Every Contact Count"],
     kind="chain", end="Making Every Contact Count",
     steps=[{"label": "Ask"}, {"label": "Advise", "note": "support works best"}, {"label": "Act", "note": "refer"}])

# u01-19
B.mk("u01-19", "pha-mdt-contribution", "radial", "What the pharmacist brings to the team",
     "Ward rounds and case conferences are the time to raise medicines issues.",
     "The pharmacist in the centre with five arms: medicines history and reconciliation; spotting interactions, duplications and wrong doses; advice on choosing, dosing, monitoring and stopping; deprescribing and medication review; education.",
     ["Reconciliation.", "Interactions, duplications.", "Choosing, dosing, monitoring.", "Deprescribing.", "Education."],
     terms=["reconciliation", "duplications", "Deprescribing", "monitoring", "Education for colleagues"],
     count=6, inward=False, centre={"label": "Pharmacist", "note": "in the MDT"},
     arms=spread([{"label": "Reconciliation"}, {"label": "Interactions", "note": "duplications, doses"}, {"label": "Dose, monitor, stop"},
                  {"label": "Deprescribing"}, {"label": "Education"}]))

B.mk("u01-19", "pha-sbar-example", "blocks", "SBAR to a prescriber, worked",
     "Say what you found, why it matters and what you recommend; then record it.",
     "An example call. Situation: Mr A, ward 7, has clarithromycin newly prescribed. Background: he takes simvastatin 40 mg daily. Assessment: clarithromycin strongly inhibits simvastatin's metabolism, risking myopathy. Recommendation: withhold simvastatin until 7 days after the course ends, or choose another antibiotic.",
     ["S: new clarithromycin.", "B: on simvastatin.", "A: myopathy risk.", "R: withhold statin or switch."],
     terms=["SBAR", "what you recommend", "Record the conversation"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "S", "note": "clarithromycin started", "col": 0, "row": 0, "colour": "a1"},
             {"label": "B", "note": "on simvastatin 40 mg", "col": 1, "row": 0, "colour": "a3"},
             {"label": "A", "note": "CYP3A4 inhibition: myopathy risk", "col": 2, "row": 0, "colour": "a2"},
             {"label": "R", "note": "withhold statin during course, or switch", "col": 3, "row": 0, "colour": "good"}])

# u01-20
B.mk("u01-20", "pha-digital", "blocks", "Digital pharmacy",
     "Online services must meet the GPhC's guidance for pharmacies at a distance.",
     "Four kinds: electronic prescribing (EPS, hospital ePMA) cuts transcription errors; shared records (Summary Care Record) show medicines and allergies; automation (robots, barcode scanning, hub-and-spoke); online pharmacy.",
     ["EPS, ePMA.", "Shared records.", "Automation.", "Online pharmacy."],
     terms=["EPS", "ePMA", "Summary Care Record", "hub-and-spoke", "Online pharmacy"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "EPS, ePMA", "note": "fewer transcription errors", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Shared records", "note": "Summary Care Record", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Automation", "note": "robots, barcodes, hub-and-spoke", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Online pharmacy", "note": "GPhC distance guidance", "col": 1, "row": 1, "colour": "a2"}])

B.mk("u01-20", "pha-tech-rules", "radial", "Technology: keep the checks",
     "Technology can fail or be configured wrongly.",
     "Safe use in the centre with four arms: keep professional checks in place; never share smartcards and use strong passwords; check AI outputs against authoritative sources; never put identifiable patient information into unapproved tools.",
     ["Keep checks.", "Don't share smartcards.", "Check AI output.", "No patient data in unapproved tools."],
     terms=["keep professional checks", "smartcards", "AI tools can be wrong", "identifiable patient information"],
     count=5, centre={"label": "Safe tech"},
     arms=spread([{"label": "Keep checks"}, {"label": "Own smartcard", "note": "strong passwords"}, {"label": "Verify AI"}, {"label": "No ID'd data", "note": "in unapproved tools"}], 45))

R = [("u01-03", "nurs-delegation-checks", "Six checks before you delegate"),
     ("u01-07", "med-calgary-cambridge", "The Calgary–Cambridge guide"),
     ("u01-07", "nurs-teach-back", "Chunk, check and teach-back"),
     ("u01-09", "med-capacity-tree", "The two-stage capacity test"),
     ("u01-09", "med-young-consent", "Consent by children and young people (England)"),
     ("u01-10", "nurs-caldicott", "The eight Caldicott principles"),
     ("u01-11", "nurs-protected-characteristics", "The nine protected characteristics"),
     ("u01-11", "nurs-discrimination-types", "Prohibited conduct under the Equality Act 2010"),
     ("u01-14", "med-swiss-cheese", "Reason's Swiss cheese model"),
     ("u01-14", "med-slip-mistake", "Slips, lapses, mistakes, violations"),
     ("u01-15", "med-five-as", "The five steps of EBM"),
     ("u01-15", "nurs-evidence-hierarchy", "A hierarchy of evidence for effectiveness"),
     ("u01-15", "med-nnt-worked", "ARR, RRR and NNT, worked"),
     ("u01-16", "nurs-gibbs-cycle", "Gibbs' reflective cycle"),
     ("u01-19", "nurs-sbar", "SBAR: escalating clearly"),
     ("u01-11", "med-inequality-actions", "Reducing health inequalities")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
