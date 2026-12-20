"""Pharmacy 16, law, ethics and governance."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u16")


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


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    cs = ("a1", "a3", "a4", "a5", "a2", "muted")
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or cs[i % 6]} for i, (l, n, c) in enumerate(items)])


# u16-01
table("u16-01", "pha-medicines-laws", "The main medicines laws",
      "The Medicines Act 1968 still underpins registration of premises.",
      "Five laws. Human Medicines Regulations 2012: licensing, classes, prescriptions, emergency supply, PGDs, labelling. Misuse of Drugs Act 1971 and Regulations 2001: controlled drugs. Safe Custody Regulations 1973: CD storage. Pharmacy Order 2010: the GPhC. Veterinary Medicines Regulations 2013: animal medicines.",
      ["HMR 2012.", "MDA 1971, MDR 2001.", "Safe Custody 1973.", "Pharmacy Order 2010.", "VMR 2013."],
      ["Human Medicines Regulations 2012", "Misuse of Drugs Act 1971", "Safe Custody", "Pharmacy Order 2010", "Veterinary Medicines Regulations 2013"],
      [("Human Medicines Regs 2012", "Licensing, classes, Rx, PGDs, labels"), ("Misuse of Drugs Act 1971 + Regs 2001", "Controlled drugs"),
       ("Safe Custody Regs 1973", "CD storage"), ("Pharmacy Order 2010", "Creates the GPhC"), ("Veterinary Medicines Regs 2013", "Animal medicines")])

B.mk("u16-01", "pha-regulators", "radial", "Who regulates what",
     "The GPhC covers Great Britain; the PSNI covers Northern Ireland.",
     "Medicines and pharmacy regulation in the centre with four bodies: MHRA (medicines and devices, manufacture, wholesale, pharmacovigilance); GPhC (pharmacists, technicians, premises in GB); PSNI (Northern Ireland); Home Office (CD licensing).",
     ["MHRA.", "GPhC.", "PSNI.", "Home Office."],
     terms=["MHRA", "GPhC", "Pharmaceutical Society of Northern Ireland", "Home Office"],
     count=5, inward=False, centre={"label": "Regulation"},
     arms=spread([{"label": "MHRA", "note": "medicines, devices"}, {"label": "GPhC", "note": "people, premises (GB)"}, {"label": "PSNI", "note": "Northern Ireland"}, {"label": "Home Office", "note": "CD licences"}], 45))

# u16-02
row("u16-02", "pha-med-classes", "Three legal classes of medicine",
    "A P or GSL medicine may be POM in some strengths, packs or indications.",
    "Three classes. POM: prescription, PGD or emergency supply. P: registered pharmacy, pharmacist supervision, questioning. GSL: other retail premises that can be closed; some pack limits.",
    ["POM.", "P.", "GSL."],
    ["POM (prescription-only medicine)", "P (pharmacy medicine)", "GSL (general sale list)"],
    [("POM", "prescription, PGD, emergency supply", "a2"), ("P", "pharmacy, pharmacist supervision", "a3"), ("GSL", "other shops; pack limits", "good")], rowH=130)

B.mk("u16-02", "pha-paracetamol-packs", "blocks", "Paracetamol and aspirin pack limits",
     "Up to 100 only in exceptional circumstances, with professional justification.",
     "Three limits for paracetamol and aspirin: GSL packs up to 16 tablets; pharmacy packs up to 32; up to 100 only exceptionally with professional justification under MHRA guidance.",
     ["GSL: 16.", "Pharmacy: 32.", "Exceptional: 100."],
     terms=["limited to 16 tablets", "up to 32", "up to 100", "professional justification"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "16", "note": "GSL pack", "col": 0, "row": 0, "colour": "good"},
             {"label": "32", "note": "pharmacy pack", "col": 1, "row": 0, "colour": "a3"},
             {"label": "100", "note": "exceptional, justified", "col": 2, "row": 0, "colour": "a2"}])

# u16-03
B.mk("u16-03", "pha-pom-rx-reqs", "radial", "What a POM prescription must have",
     "Schedule 2 and 3 CDs have extra requirements.",
     "A POM prescription in the centre with six requirements: signature in ink or advanced electronic signature; prescriber's address; date; type of prescriber; patient name and address; age if under 12.",
     ["Signature.", "Prescriber address.", "Date.", "Prescriber type.", "Patient name, address.", "Age if < 12."],
     terms=["Signed in ink", "advanced electronic signature", "type of prescriber", "age if under 12"],
     count=7, inward=True, centre={"label": "POM Rx"},
     arms=spread([{"label": "Signature", "note": "ink or e-signature"}, {"label": "Prescriber address"}, {"label": "Date"}, {"label": "Prescriber type"}, {"label": "Patient name, address"}, {"label": "Age if < 12"}]))

row("u16-03", "pha-rx-validity", "How long prescriptions last",
    "Repeatable prescriptions state how many times they can be dispensed.",
    "Two validity periods: most POM prescriptions 6 months from the appropriate date; Schedule 2, 3 and 4 CDs 28 days.",
    ["POM: 6 months.", "CD 2–4: 28 days."],
    ["valid for 6 months", "valid for 28 days", "Repeatable prescriptions"],
    [("6 months", "most POM prescriptions", "a1"), ("28 days", "Schedule 2, 3 and 4 CDs", "a2")], rowH=130)

# u16-04
table("u16-04", "pha-prescriber-types", "Who can prescribe what",
      "From 2026 newly registered pharmacists are independent prescribers.",
      "Four groups. Doctors: any medicine. Dentists: dental treatment. Independent prescribers (pharmacists, nurses, midwives): any medicine within competence, including most CDs; others with some restrictions. Supplementary prescribers (dietitians, diagnostic radiographers): within a clinical management plan.",
      ["Doctors.", "Dentists.", "Independent.", "Supplementary."],
      ["Doctors", "dentists", "Independent prescribers", "Supplementary prescribers", "clinical management plan"],
      [("Doctors", "Any medicine"), ("Dentists", "Dental treatment"), ("Independent prescribers", "Any medicine within competence"), ("Supplementary prescribers", "Within a clinical management plan")])

B.mk("u16-04", "pha-addiction-licence", "blocks", "Three drugs only licensed doctors prescribe for addiction",
     "Every prescriber stays within their competence and scope.",
     "Three drugs that only doctors with a Home Office licence may prescribe for treating addiction: diamorphine; dipipanone; cocaine.",
     ["Diamorphine.", "Dipipanone.", "Cocaine."],
     terms=["Home Office licence", "diamorphine, dipipanone or cocaine"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Diamorphine", "col": 0, "row": 0, "colour": "a2"}, {"label": "Dipipanone", "col": 1, "row": 0, "colour": "a2"}, {"label": "Cocaine", "col": 2, "row": 0, "colour": "a2"},
             {"label": "For addiction: only doctors with a Home Office licence", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

# u16-05
B.mk("u16-05", "pha-emergency-supply-tree", "decision-tree", "Emergency supply at a patient's request",
     "Label: \"Emergency supply\"; record in the POM register.",
     "Immediate need, and a prescription can't be obtained without undue delay? If no, no supply. Treated with it before by a relevant prescriber? If no, no supply. Is it a Schedule 1, 2 or 3 CD (other than phenobarbital for epilepsy)? If yes, no supply. Otherwise supply: usually up to 30 days; CDs 4, 5 and phenobarbital up to 5 days.",
     ["Immediate need.", "Previously prescribed.", "Not CD 1–3.", "Supply."],
     terms=["immediate need", "treated with the medicine before", "no more than 30 days", "limited to 5 days", "phenobarbital for epilepsy"],
     start="a", nodes={"a": {"q": "Immediate need, no Rx in time?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "No supply", "tone": "warn"},
                       "b": {"q": "Prescribed it before?", "yes": "c", "no": "x2"},
                       "x2": {"outcome": "No supply", "tone": "warn"},
                       "c": {"q": "Not Schedule 1–3 (bar phenobarbital)?", "yes": "ok", "no": "x3"},
                       "x3": {"outcome": "No supply of CD", "tone": "warn"},
                       "ok": {"outcome": "≤ 30 days (CD 4–5: 5 days)", "tone": "good"}})

row("u16-05", "pha-emergency-limits", "Emergency supply: the numbers",
    "At a prescriber's request, the prescription must follow within 72 hours.",
    "Three numbers: usually up to 30 days' treatment (smallest pack for inhalers and creams); 5 days for Schedule 4 and 5 CDs and phenobarbital for epilepsy; a prescriber's prescription within 72 hours.",
    ["30 days.", "5 days.", "72 hours."],
    ["30 days' treatment", "limited to 5 days", "within 72 hours"],
    [("30 days", "usual maximum", "a1"), ("5 days", "CD 4, 5; phenobarbital", "a3"), ("72 hours", "prescriber's Rx follows", "a5")])

# u16-06
table("u16-06", "pha-pgd-psd", "PGD or PSD?",
      "Pharmacy First, flu vaccination and EHC often run under PGDs.",
      "Two directions. PGD: a group of patients meeting criteria; signed by a doctor (or dentist) and pharmacist, authorised by the organisation; named competent registered professionals only; can't be delegated. PSD: a named patient, often a hospital chart; allows administration (even by a trained HCA); isn't a prescription for community supply.",
      ["PGD: group.", "PSD: named patient."],
      ["PGDs", "signed by a doctor (or dentist) and a pharmacist", "can't be delegated", "PSD", "healthcare assistant"],
      [("Covers", "PGD: group by criteria · PSD: named patient"), ("Signed by", "PGD: doctor + pharmacist · PSD: prescriber"),
       ("Who uses it", "PGD: named registrants · PSD: trained staff"), ("Delegation", "PGD: never · PSD: administration only")])

B.mk("u16-06", "pha-pgd-contents", "radial", "What a PGD must specify",
     "Many controlled drugs and unlicensed medicines can't be included (NICE MPG2).",
     "A PGD in the centre with six contents: the medicine; the clinical condition; inclusion and exclusion criteria; dosing; follow-up and records; the professional groups and named individuals.",
     ["Medicine.", "Condition.", "Criteria.", "Dosing.", "Records.", "Who."],
     terms=["inclusion and exclusion criteria", "named individuals", "MPG2"],
     count=7, inward=True, centre={"label": "PGD"},
     arms=spread([{"label": "Medicine"}, {"label": "Condition"}, {"label": "In / exclusion"}, {"label": "Dosing"}, {"label": "Follow-up, records"}, {"label": "Named staff"}]))

# u16-07
B.mk("u16-07", "pha-supply-chain", "process", "A legitimate supply chain",
     "Falsified medicines enter through unlicensed sellers and online sources.",
     "A chain: licensed manufacturer; licensed wholesaler following Good Distribution Practice; verified purchase by the pharmacy; check packs for tampering; supply. Suspected falsified medicines are reported to the MHRA.",
     ["Manufacturer.", "Wholesaler (GDP).", "Verified purchase.", "Check pack."],
     terms=["wholesale dealer's licence", "Good Distribution Practice", "licensed wholesalers", "tampering"],
     kind="chain", end="suspect falsified? report to MHRA",
     steps=[{"label": "Manufacturer"}, {"label": "Wholesaler", "note": "licence, GDP"}, {"label": "Verified purchase"}, {"label": "Check pack", "note": "tampering"}])

B.mk("u16-07", "pha-wholesale-or-not", "blocks", "Is it wholesale?",
     "Online pharmacies must be GPhC registered and meet distance-selling standards.",
     "Two cases. Supply to a patient against a prescription: retail. Supply to another healthcare professional for use in their practice: wholesale, which needs a licence except in narrow MHRA-described circumstances.",
     ["To a patient: retail.", "To a professional: wholesale."],
     terms=["Supplies to other healthcare professionals for use in their practice are wholesale supplies", "Online pharmacies"],
     cols=2, rows=1, cover=True, rowH=140,
     blocks=[{"label": "To a patient", "note": "retail supply", "col": 0, "row": 0, "colour": "good"},
             {"label": "To a professional for their practice", "note": "wholesale: licence (narrow exceptions)", "col": 1, "row": 0, "colour": "a3"}])

# u16-08
B.mk("u16-08", "pha-label-reqs", "radial", "Required particulars on a dispensing label",
     "Avoid \"as directed\": give the dose in plain terms.",
     "A dispensing label in the centre with six legal particulars: patient name; pharmacy name and address; date of dispensing; medicine name, strength and form; directions; precautions and \"Keep out of the sight and reach of children\".",
     ["Patient.", "Pharmacy.", "Date.", "Medicine.", "Directions.", "Precautions, children."],
     terms=["name and address of the pharmacy", "date of dispensing", "Directions for use", "Keep out of the sight and reach of children"],
     count=7, inward=True, centre={"label": "Label"},
     arms=spread([{"label": "Patient name"}, {"label": "Pharmacy name, address"}, {"label": "Date"}, {"label": "Medicine, strength"}, {"label": "Directions"}, {"label": "Precautions; out of reach"}]))

row("u16-08", "pha-label-good-practice", "Beyond the legal minimum",
    "Specials, unlicensed medicines and emergency supplies need extra care.",
    "Three good-practice additions: BNF cautionary labels (such as \"May cause drowsiness\"); unambiguous directions, not \"as directed\"; accessible formats (large print, translated, pictorial).",
    ["Cautionary labels.", "Clear dose.", "Accessible formats."],
    ["cautionary labels", "May cause drowsiness", "avoid \"as directed\"", "large print"],
    [("BNF cautionary", "\"May cause drowsiness\"", "a1"), ("Plain dose", "not \"as directed\"", "a3"), ("Accessible", "large print, pictures", "a4")])

# u16-09
table("u16-09", "pha-cd-schedule-table", "Controlled drug schedules and their controls",
      "Gabapentin and pregabalin became Schedule 3 in April 2019.",
      "Five schedules. 1: no medicinal use (LSD, raw cannabis); Home Office licence. 2: diamorphine, morphine, methadone, oxycodone, fentanyl, methylphenidate; Rx, register, safe custody, witnessed destruction. 3: buprenorphine, temazepam, midazolam, tramadol, gabapentinoids; Rx rules, some safe custody, no register. 4: benzodiazepines, z-drugs; anabolic steroids. 5: low-strength codeine products; invoices 2 years.",
      ["Sch 1.", "Sch 2.", "Sch 3.", "Sch 4.", "Sch 5."],
      ["Schedule 1", "Schedule 2", "Schedule 3", "Schedule 4", "Schedule 5", "April 2019"],
      [("Schedule 1", "LSD, raw cannabis: licence only"), ("Schedule 2", "Morphine, oxycodone: Rx, register, custody"),
       ("Schedule 3", "Tramadol, pregabalin: Rx rules, no register"), ("Schedule 4", "Benzodiazepines, z-drugs; steroids"), ("Schedule 5", "Low-strength codeine: invoices 2 y")],
      colours=("muted", "a2", "a3", "a1", "good"))

row("u16-09", "pha-cd-moves", "Recent schedule moves",
    "Check the current schedule in the BNF or MEP: drugs are added and moved.",
    "Two moves: November 2018, cannabis-based products for medicinal use moved to Schedule 2 (specialist doctors only); April 2019, gabapentin and pregabalin became Schedule 3.",
    ["Nov 2018: cannabis-based to Sch 2.", "Apr 2019: gabapentinoids to Sch 3."],
    ["November 2018", "April 2019", "Cannabis-based products for medicinal use"],
    [("November 2018", "cannabis-based products → Schedule 2", "a4"), ("April 2019", "gabapentin, pregabalin → Schedule 3", "a3")], rowH=130)

# u16-10
B.mk("u16-10", "pha-cd-rx-checklist", "radial", "Schedule 2 and 3 prescription checklist",
     "Total quantity must be in both words and figures.",
     "A CD prescription in the centre with seven requirements: patient name and address; form; strength where appropriate; dose; total quantity in words and figures; prescriber signature, date and UK address; instalment amount and interval if relevant.",
     ["Patient.", "Form.", "Strength.", "Dose.", "Words and figures.", "Signature, date, address.", "Instalments."],
     terms=["The form", "The dose", "in both words and figures", "instalment", "for dental treatment only"],
     count=8, inward=True, centre={"label": "CD Rx"},
     arms=spread([{"label": "Patient, address"}, {"label": "Form"}, {"label": "Strength"}, {"label": "Dose"}, {"label": "Total: words + figures"}, {"label": "Signature, date"}, {"label": "Instalments"}]))

row("u16-10", "pha-cd-rx-practice", "CD prescriptions in practice",
    "Pharmacists may fix minor typos or add missing words or figures if intent is clear.",
    "Three practice points: valid 28 days; good practice no more than 30 days' supply; ask for ID from the person collecting Schedule 2 CDs and record whether seen.",
    ["28 days valid.", "≤ 30 days' supply.", "ID for Sch 2."],
    ["28 days from the appropriate date", "no more than 30 days' supply", "ask for identification"],
    [("28 days", "validity", "a2"), ("≤ 30 days", "supply (good practice)", "a3"), ("ID", "Schedule 2 collection", "a1")])

# u16-11
table("u16-11", "pha-cd-register-entries", "CD register entries",
      "Each drug, strength and form on its own page; kept 2 years from the last entry.",
      "Two entry types. Receipts: date, supplier name and address, quantity, name and form. Supplies: date, patient name and address, prescriber details, quantity, whether ID was asked for and seen. Made the same day or next, in ink or audited electronic form.",
      ["Receipts.", "Supplies.", "Same or next day."],
      ["Receipts", "Supplies", "whether ID was asked for and seen", "at least 2 years"],
      [("Receipt", "Date, supplier, quantity, form"), ("Supply", "Date, patient, prescriber, quantity, ID"), ("When", "Same day or next"), ("Kept", "2 years from last entry")])

B.mk("u16-11", "pha-cd-balance", "process", "Running balance checks",
     "Patient-returned CDs are recorded separately, not in the register.",
     "A cycle: keep a running balance; check against stock (for example weekly); investigate discrepancies promptly; report unresolved ones to the CDAO.",
     ["Balance.", "Check weekly.", "Investigate.", "Report to CDAO."],
     terms=["running balance", "weekly", "controlled drugs accountable officer"],
     kind="chain", end="unresolved: tell the CDAO",
     steps=[{"label": "Running balance"}, {"label": "Check stock", "note": "e.g. weekly"}, {"label": "Investigate", "note": "promptly"}])

# u16-12
B.mk("u16-12", "pha-safe-custody", "blocks", "Which CDs go in the cabinet",
     "Many pharmacies lock away all Schedule 3 CDs as good practice.",
     "Two groups. Required: all Schedule 2 CDs (except quinalbarbitone), plus Schedule 3 buprenorphine and temazepam. Not required: most Schedule 3 (phenobarbital, midazolam, tramadol, gabapentin, pregabalin).",
     ["Required: Sch 2, buprenorphine, temazepam.", "Not required: most Sch 3."],
     terms=["quinalbarbitone", "buprenorphine and temazepam", "phenobarbital, midazolam, tramadol, gabapentin, pregabalin"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Must be locked", "note": "Sch 2 · buprenorphine · temazepam", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Not required", "note": "phenobarbital · midazolam · tramadol · gabapentinoids", "col": 1, "row": 0, "colour": "muted"}])

table("u16-12", "pha-cd-destruction", "Destroying controlled drugs",
      "Denaturing makes the drug irretrievable before waste disposal.",
      "Two cases. Stock Schedule 2 CDs: destroyed with an authorised witness, recorded in the register. Patient returns: no authorised witness needed; good practice is a staff witness, a separate record and a denaturing kit.",
      ["Stock: authorised witness.", "Returns: staff witness."],
      ["authorised witness", "Patient-returned", "denaturing kit"],
      [("Stock Sch 2", "Authorised witness; register entry"), ("Patient returns", "Staff witness; separate record"), ("Both", "Denaturing kit")])

# u16-13
row("u16-13", "pha-rp-duties", "The responsible pharmacist's duties",
    "One pharmacy at a time.",
    "Four duties: secure safe and effective running; display a notice (name, registration number, in charge); keep the RP record; make sure procedures are in place, followed and reviewed.",
    ["Safe running.", "Notice.", "RP record.", "Procedures."],
    ["safe and effective running", "Display a notice", "RP record", "pharmacy procedures"],
    [("Safe running", None, "a1"), ("Notice", "name, reg number", "a3"), ("RP record", "times as RP", "a4"), ("Procedures", "followed, reviewed", "a5")])

B.mk("u16-13", "pha-rp-absence", "blocks", "When the RP is absent",
     "Up to 2 hours, contactable and able to return promptly.",
     "Three columns while no pharmacist is present. Can continue: GSL sales; some preparatory tasks. Stop: P sales. Stop: POM supply.",
     ["GSL: yes.", "P: no.", "POM: no."],
     terms=["up to 2 hours", "P medicines can't be sold", "GSL medicines can be sold"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "GSL sales", "note": "continue", "col": 0, "row": 0, "colour": "good"},
             {"label": "P sales", "note": "stop", "col": 1, "row": 0, "colour": "bad"},
             {"label": "POM supply", "note": "stop", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Absence: up to 2 hours, contactable, can return promptly", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

# u16-14
table("u16-14", "pha-retention", "How long to keep records",
      "Records: accurate, contemporaneous, attributable, secure.",
      "Five records. POM register and private prescriptions: 2 years. CD registers: 2 years from last entry. CD requisitions and invoices: 2 years. RP record: 5 years. Specials supply records: 5 years.",
      ["POM register: 2 y.", "CD register: 2 y.", "RP record: 5 y.", "Specials: 5 y."],
      ["POM register", "CD registers", "RP record", "Specials"],
      [("POM register, private Rx", "2 years"), ("CD register", "2 years from last entry"), ("CD requisitions, invoices", "2 years"), ("RP record", "5 years"), ("Specials supply", "5 years")],
      colours=("a1", "a1", "a1", "a3", "a3"))

row("u16-14", "pha-good-records", "Four qualities of a good record",
    "Record interventions, especially when deviating from a prescription.",
    "Four qualities: accurate; contemporaneous; attributable (who did it); legible or electronically secure.",
    ["Accurate.", "Contemporaneous.", "Attributable.", "Legible, secure."],
    ["contemporaneous", "attributable", "UK GDPR"],
    [("Accurate", None, "a1"), ("Contemporaneous", None, "a3"), ("Attributable", "who did it", "a4"), ("Legible, secure", None, "a5")])

# u16-15
B.mk("u16-15", "pha-ftp-outcomes", "process", "GPhC fitness to practise outcomes",
     "Interim orders can restrict practice during an investigation.",
     "A chain of increasing severity: no action; warning; conditions; suspension; removal from the register.",
     ["No action.", "Warning.", "Conditions.", "Suspension.", "Removal."],
     terms=["no action, a warning, conditions, suspension and removal", "Interim orders"],
     kind="chain", end="removal from the register",
     steps=[{"label": "No action"}, {"label": "Warning"}, {"label": "Conditions"}, {"label": "Suspension"}])

B.mk("u16-15", "pha-ftp-concerns", "radial", "What raises a fitness to practise concern",
     "Revalidation and reflection keep you fit to practise.",
     "Concern in the centre with five sources: misconduct; deficient professional performance; adverse health; criminal convictions; dishonesty.",
     ["Misconduct.", "Performance.", "Health.", "Convictions.", "Dishonesty."],
     terms=["misconduct", "deficient professional performance", "adverse health", "criminal convictions", "dishonesty"],
     count=6, inward=True, centre={"label": "FtP concern"},
     arms=spread([{"label": "Misconduct"}, {"label": "Performance"}, {"label": "Health"}, {"label": "Convictions"}, {"label": "Dishonesty"}]))

# u16-16
B.mk("u16-16", "pha-safeguard-signs", "radial", "Safeguarding signs at the counter",
     "Confidentiality isn't a barrier to sharing to protect someone at risk.",
     "Concern in the centre with five signs: repeated requests for misusable medicines; unexplained injuries; a child buying medicines inappropriately; a carer controlling someone's medicines; self-neglect.",
     ["Repeat requests.", "Injuries.", "Child buying.", "Controlling carer.", "Self-neglect."],
     terms=["repeated requests", "unexplained injuries", "a child buying medicines", "carer controlling", "self-neglect"],
     count=6, inward=True, centre={"label": "Concern"},
     arms=spread([{"label": "Repeat requests"}, {"label": "Unexplained injury"}, {"label": "Child buying"}, {"label": "Controlling carer"}, {"label": "Self-neglect"}]))

B.mk("u16-16", "pha-safeguard-response", "decision-tree", "Responding to a safeguarding concern",
     "Train to the level your role requires (CPPE Level 2 in England).",
     "Is someone in immediate danger? If yes, contact the police or emergency services. If no, speak to the safeguarding lead and follow local procedures, sharing information appropriately.",
     ["Danger: 999.", "Else: safeguarding lead."],
     terms=["immediate danger", "safeguarding lead", "Care Act 2014", "Children Acts 1989 and 2004"],
     start="a", nodes={"a": {"q": "No immediate danger?", "yes": "lead", "no": "999"},
                       "999": {"outcome": "Police or emergency services", "tone": "warn"},
                       "lead": {"outcome": "Safeguarding lead; local procedure", "tone": "good"}})

# u16-17
B.mk("u16-17", "pha-governance-parts", "radial", "Clinical governance in a pharmacy",
     "The GPhC requires pharmacies to manage risk and keep improving.",
     "Governance in the centre with six components: SOPs; risk management and incident reporting (Learn from Patient Safety Events); audit; training and competence; patient feedback and complaints; information governance.",
     ["SOPs.", "Incidents.", "Audit.", "Training.", "Feedback.", "Information."],
     terms=["Standard operating procedures", "Learn from Patient Safety Events", "Audit", "Information governance"],
     count=7, centre={"label": "Governance"},
     arms=spread([{"label": "SOPs"}, {"label": "Incidents", "note": "LFPSE"}, {"label": "Audit"}, {"label": "Training"}, {"label": "Feedback"}, {"label": "Info governance"}]))

row("u16-17", "pha-dispensing-defence", "The dispensing error defence",
    "Just culture: report without blame, but reckless behaviour is still accountable.",
    "Two dates: 2018 for registered pharmacies and 2022 for hospital and other pharmacy services, when a legal defence for inadvertent dispensing errors made in good faith was introduced.",
    ["2018: registered pharmacies.", "2022: hospital and others."],
    ["Since 2018", "2022", "inadvertent dispensing errors made in good faith", "just, open culture"],
    [("2018", "registered pharmacies", "a1"), ("2022", "hospital and other services", "a4")], rowH=130)

# u16-18
table("u16-18", "pha-four-nations-table", "Pharmacy across the four nations",
      "HMR 2012 and MDR 2001 apply UK-wide (some NI CD differences).",
      "Four nations. England: prescription charges (with exemptions); Pharmacy First with seven conditions (2024); ICBs. Scotland: free; Pharmacy First Scotland; health boards. Wales: free; Common Ailments Service; health boards. Northern Ireland: free; Pharmacy First services; PSNI; HSC trusts.",
      ["England.", "Scotland.", "Wales.", "Northern Ireland."],
      ["Prescription charges", "seven common conditions", "Common Ailments Service", "integrated care boards", "health and social care trusts"],
      [("England", "Charges; Pharmacy First (7 conditions); ICBs"), ("Scotland", "Free; Pharmacy First Scotland"), ("Wales", "Free; Common Ailments Service"), ("Northern Ireland", "Free; PSNI regulates; HSC trusts")])

# u16-19
B.mk("u16-19", "pha-four-principles", "blocks", "The four principles in a pharmacy dilemma",
     "The law is the minimum, not the whole answer.",
     "Four principles: autonomy (the person's choice); beneficence (doing good); non-maleficence (avoiding harm); justice (fairness).",
     ["Autonomy.", "Beneficence.", "Non-maleficence.", "Justice."],
     terms=["autonomy", "beneficence", "non-maleficence", "justice"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Autonomy", "note": "their choice", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Beneficence", "note": "do good", "col": 1, "row": 0, "colour": "good"},
             {"label": "Non-maleficence", "note": "avoid harm", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Justice", "note": "fairness", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u16-19", "pha-conscience", "process", "Declining a service on personal beliefs",
     "You can't refuse someone because of who they are.",
     "A chain: you may decline some services on religion or beliefs; make sure the person can still get care; refer appropriately and without delay; don't impose your views.",
     ["Decline service.", "Ensure care.", "Refer promptly.", "Don't impose."],
     terms=["religion, personal values and beliefs", "refer them appropriately and without delay", "not impose their views"],
     kind="chain", end="patient care comes first",
     steps=[{"label": "May decline"}, {"label": "Ensure care"}, {"label": "Refer without delay"}, {"label": "Don't impose views"}])

# u16-20
table("u16-20", "pha-vet-classes", "Veterinary medicine classes",
      "POM-V and POM-VPS supply records: 5 years.",
      "Four classes. POM-V: vet prescribes; vet or pharmacist supplies on written prescription. POM-VPS: vet, pharmacist or SQP prescribes and supplies. NFA-VPS: non-food animals; vet, pharmacist or SQP. AVM-GSL: general sale.",
      ["POM-V.", "POM-VPS.", "NFA-VPS.", "AVM-GSL."],
      ["POM-V", "POM-VPS", "NFA-VPS", "AVM-GSL", "suitably qualified person"],
      [("POM-V", "Vet prescribes"), ("POM-VPS", "Vet, pharmacist or SQP"), ("NFA-VPS", "Non-food animals; vet, pharmacist, SQP"), ("AVM-GSL", "General sale")])

B.mk("u16-20", "pha-cascade", "process", "The prescribing cascade",
     "Vet prescriptions: valid 6 months (28 days for Schedule 2–4 CDs).",
     "A chain used only when no authorised veterinary medicine exists for the condition in that species: a vet medicine authorised for another species or condition; then a human medicine; then an extemporaneous preparation.",
     ["Other species or condition.", "Human medicine.", "Extemporaneous."],
     terms=["authorised for another species or condition", "then a human medicine", "extemporaneous preparation"],
     kind="chain", end="each step only if the one before fails",
     steps=[{"label": "Authorised vet medicine", "note": "first"}, {"label": "Other species or condition"}, {"label": "Human medicine"}, {"label": "Extemporaneous"}])

R = [("u16-09", "nurs-cd-schedules", "CD schedules"),
     ("u16-10", "med-cd-rx", "A CD prescription"),
     ("u16-03", "med-rx-anatomy", "Anatomy of a prescription"),
     ("u16-15", "nurs-current-impairment", "Is practice impaired today?"),
     ("u16-16", "nurs-adult-abuse-types", "Types of abuse"),
     ("u16-16", "nurs-child-concern-response", "Child safeguarding"),
     ("u16-17", "nurs-incident-cycle", "Incident learning"),
     ("u16-19", "med-ethics-steps", "Working through an ethical case")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
