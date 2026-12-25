"""Law 1, foundations of the legal system of England and Wales."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Law, Q, O

L = Law("u01")

# u01-01 What is law?
L.table("u01-01", "law-rule-kinds", "Legal, moral and social rules",
        "What makes a rule legal is its source and its enforcement, not its content.",
        ["Legal rules", "Moral rules", "Social rules"],
        [("Legal rules", "made or recognised by Parliament or the courts, and backed by state enforcement"),
         ("Moral rules", "right and wrong: many overlap with law, many don't (lying to a friend)"),
         ("Social rules and customs", "queueing, dress codes: enforced by disapproval, not courts")])
L.row("u01-01", "law-what-is-law-theories", "Three answers to “what is law?”",
      "Positivists separate law from morality; natural lawyers connect them; realists watch what courts actually do.",
      ["Legal positivism", "Natural law", "Legal realism", "rule of recognition"],
      [("Legal positivism", "Bentham, Austin, Hart: whatever the recognised sources lay down (Hart's rule of recognition)"),
       ("Natural law", "Aquinas, Fuller, Finnis: a grossly unjust rule is defective as law"),
       ("Legal realism", "law is what courts actually do: study decisions, not just rules")])
L.tree("u01-01", "law-is-it-a-legal-duty", "Is it a legal duty?",
       "The red light at 3 a.m.: stopping may achieve nothing, but the duty is legal because of where it comes from and how it is enforced.",
       ["legitimate authority", "enforcement", "legal duty"],
       {"q1": Q("Was the rule made or recognised by a legitimate authority, such as Parliament or the courts?", "q2", "n1"),
        "n1": O("Not law: at most a moral rule or a social custom", "warn"),
        "q2": Q("Is it backed by state enforcement: prosecution, damages, injunctions or invalidity?", "y", "n2"),
        "n2": O("Not a legal rule: nothing the state will enforce", "warn"),
        "y": O("A legal duty, whatever you think of its merits")})

# u01-02 The nature and purposes of law
L.radial("u01-02", "law-purposes", "What law is for",
         "When you analyse a rule, ask which of these it serves: a purposive reading often explains hard cases.",
         ["Order and security", "Dispute resolution", "Facilitation", "Protection of rights", "Regulation", "Social change"],
         "Law",
         [("Order and security", "criminal law deters and punishes"), ("Dispute resolution", "a peaceful, final settlement"),
          ("Facilitation", "contracts, property, companies"), ("Protection of rights", "limits on state power"),
          ("Regulation", "health and safety, data, finance"), ("Social change and justice", "equality legislation")])
L.table("u01-02", "law-purposes-tensions", "Purposes pull against each other",
        "Much legal argument is about where to strike these balances.",
        ["Certainty", "fairness in the individual case", "discretion", "Individual liberty", "public protection"],
        [("Certainty: fixed rules", "Fairness in the individual case: discretion"),
         ("Individual liberty", "Public protection")],
        head=("One side", "The other side"),
        alt="Purposes pull against each other. Certainty, which favours fixed rules, against fairness in the individual case, which favours discretion. Individual liberty against public protection.",
        desc=["Certainty favours fixed rules; fairness in the individual case favours discretion.", "Individual liberty pulls against public protection."])
L.row("u01-02", "law-land-in-writing", "Why land contracts must be in writing",
      "Law of Property (Miscellaneous Provisions) Act 1989, s 2: one rule serving three purposes at once.",
      ["Facilitation", "Certainty", "Protection"],
      [("Facilitation", "a clear, provable bargain for a high-value transaction"),
       ("Certainty", "fewer disputes about oral terms"),
       ("Protection", "nobody is bound by a casual conversation")])

# u01-03 Sources of law
L.stack("u01-03", "law-source-hierarchy", "Which source prevails",
        "Where an Act and a common law rule conflict, the Act prevails; case law interprets legislation.",
        ["Acts of Parliament", "Delegated", "case law"],
        [("Acts of Parliament", "primary legislation: courts cannot strike them down"),
         ("Delegated legislation", "valid only within the parent Act's powers"),
         ("Binding case law", "common law and equity, through precedent")],
        "prevails over the layer below")
L.table("u01-03", "law-other-sources", "Other sources and how much they count",
        "Only incorporated treaties are part of domestic law; secondary sources never bind.",
        ["Custom", "Constitutional conventions", "International law", "Secondary sources", "dualist"],
        [("Custom", "rarely a source: immemorial (since 1189), reasonable, certain, continuously observed"),
         ("Constitutional conventions", "binding in politics, not enforced by courts"),
         ("International law", "binds the UK internationally; domestic law only once Parliament incorporates it (dualist)"),
         ("Secondary sources", "textbooks, articles, Law Commission reports: persuasive only")])
L.chain("u01-03", "law-assimilated-law", "From EU law to assimilated law",
        "EU-derived law stayed on the statute book after Brexit, under a new name from 2024.",
        ["European Union (Withdrawal) Act 2018", "Retained EU Law (Revocation and Reform) Act 2023", "assimilated law"],
        [("EU-derived law", "in force before Brexit"),
         ("European Union (Withdrawal) Act 2018", "keeps it after Brexit"),
         ("Retained EU Law (Revocation and Reform) Act 2023", "renames it")],
        "Assimilated law, from 1 January 2024")

# u01-04 Common law and equity
L.grid("u01-04", "law-common-law-equity", "Common law and equity",
       "Equitable remedies are discretionary, guided by the maxims; damages follow as of right once liability is proved.",
       ["Common law", "Equity", "Court of Chancery", "damages", "specific performance", "injunctions", "discretionary"],
       ["", "Common law", "Equity"],
       [("Origin", "local customs made common by itinerant royal judges", "the Lord Chancellor and the Court of Chancery, based on conscience"),
        ("Main remedies", "damages", "specific performance, injunctions, rescission, rectification; the trust"),
        ("Available", "as of right once liability is proved", "discretionary: a court may refuse")], rowH=70)
L.row("u01-04", "law-equity-maxims", "Five maxims of equity",
      "The maxims guide when a court will refuse an equitable remedy.",
      ["clean hands", "laches", "volunteer", "substance", "Equity follows the law"],
      [("Clean hands", "who comes to equity must come with clean hands"), ("Delay defeats equity", "laches"),
       ("No help for a volunteer", "equity will not assist a volunteer"), ("Substance, not form", "equity looks to the substance"),
       ("Equity follows the law", None)], rowH=130)
L.chain("u01-04", "law-equity-history", "How equity came to prevail",
        "The Judicature Acts fused the administration of law and equity, not their rules.",
        ["writ", "Lord Chancellor", "Court of Chancery", "Earl of Oxford's Case", "Judicature Acts", "Senior Courts Act 1981, s 49"],
        [("No writ, no remedy", "the common law's gaps"), ("Petitions to the Lord Chancellor", None),
         ("Court of Chancery", "rules based on conscience"), ("Earl of Oxford's Case (1615)", "equity has priority"),
         ("Judicature Acts", "one court system")],
        "Where the rules conflict, equity prevails (Senior Courts Act 1981, s 49)")

# u01-05 Civil and criminal law
L.grid("u01-05", "law-civil-criminal", "Criminal and civil cases compared",
       "The civil standard is lower, so an acquittal does not stop a civil claim.",
       ["beyond reasonable doubt", "balance of probabilities", "Crown Prosecution Service", "Claimant", "liable"],
       ["", "Criminal", "Civil"],
       [("Purpose", "punish and protect the public", "compensate and put matters right"),
        ("Parties", "R (the Crown) v Defendant", "Claimant v Defendant"),
        ("Who starts it", "usually the Crown Prosecution Service", "the person wronged"),
        ("Standard of proof", "beyond reasonable doubt", "balance of probabilities"),
        ("Outcome", "guilty or not guilty, then sentence", "liable or not liable, then remedy"),
        ("Courts", "magistrates' courts, Crown Court", "county court, High Court")])
L.layout("u01-05", "law-one-facts-two-cases", "One set of facts, two cases",
         "A driver runs a red light and injures a cyclist. A conviction can be used as evidence in the civil claim (Civil Evidence Act 1968, s 11).",
         ["Criminal", "Civil", "negligence", "Civil Evidence Act 1968, s 11"], 2, 3,
         [{"label": "A driver runs a red light and injures a cyclist", "col": 0, "row": 0, "cs": 2, "colour": "muted"},
          {"label": "Criminal: the CPS may prosecute", "note": "a fine, disqualification or prison", "col": 0, "row": 1, "colour": "a1"},
          {"label": "Civil: the cyclist sues in negligence", "note": "damages for injury and losses", "col": 1, "row": 1, "colour": "a3"},
          {"label": "A conviction is evidence in the civil claim (s 11)", "col": 0, "row": 2, "colour": "a4"},
          {"label": "An acquittal doesn't bar the civil claim: lower standard", "col": 1, "row": 2, "colour": "a5"}],
         "One set of facts, two cases. A driver runs a red light and injures a cyclist. Criminal: the CPS may prosecute, leading to a fine, disqualification or prison. Civil: the cyclist sues in negligence for damages. A conviction can be used as evidence in the civil claim; an acquittal does not bar it, because the civil standard is lower.",
         ["Criminal: the CPS may prosecute a driving offence; the result is a fine, disqualification or prison.",
          "Civil: the cyclist can sue in negligence for damages for injury and losses.",
          "A conviction can be used as evidence in the civil claim (Civil Evidence Act 1968, s 11).",
          "An acquittal does not prevent a civil claim, because the civil standard of proof is lower."], rowH=78)

# u01-06 Public and private law
L.table("u01-06", "law-public-private", "Public and private law",
        "The test is the kind of relationship and right involved, not just who the parties are.",
        ["Constitutional law", "Administrative law", "Criminal law", "Human rights law", "Private law"],
        [("Constitutional law (public)", "the structure and powers of the state"),
         ("Administrative law (public)", "control of public bodies, mainly by judicial review"),
         ("Criminal law (public)", "the state prosecutes"),
         ("Human rights law (public)", "rights against public authorities (s 6)"),
         ("Private law", "contract, tort, property, trusts, family, company: enforced by the individual")])
L.tree("u01-06", "law-judicial-review-route", "Judicial review or an ordinary claim?",
       "Public law challenges normally go by judicial review, with its short time limit and permission stage.",
       ["judicial review", "CPR Part 54", "three months", "abuse of process", "O'Reilly v Mackman"],
       {"q1": Q("Is the claim a challenge to a public body's decision on a public law right?", "q2", "n1"),
        "n1": O("An ordinary private law claim: a council can be sued in contract like anyone else"),
        "q2": Q("Is it brought promptly and in any event within three months?", "y", "n2"),
        "n2": O("Out of time; using an ordinary claim to dodge the limit can be an abuse of process (O'Reilly v Mackman [1983])", "bad"),
        "y": O("Judicial review under CPR Part 54, with a permission stage")})

# u01-07 The English legal system
L.row("u01-07", "law-els-features", "Four features of the English legal system",
      "A common law system, unlike civil law systems built on comprehensive codes.",
      ["common law system", "Adversarial procedure", "Parliamentary sovereignty", "Jury trial"],
      [("Common law system", "judges' decisions are a major source of law"),
       ("Adversarial procedure", "the judge is a neutral umpire"),
       ("Parliamentary sovereignty", "courts cannot strike down Acts"),
       ("Jury trial", "for serious criminal cases in the Crown Court")])
L.table("u01-07", "law-uk-jurisdictions", "Three legal systems in the UK",
        "Always state the jurisdiction: “English law” usually means the law of England and Wales.",
        ["Senedd", "Scotland", "Northern Ireland", "Supreme Court"],
        [("England and Wales", "one common law system; the Senedd makes law for Wales in devolved areas"),
         ("Scotland", "mixed civil-common law system with its own courts"),
         ("Northern Ireland", "common law close to England's, with separate courts and legislation"),
         ("UK Supreme Court", "hears appeals from all three, except Scottish criminal appeals")])
L.radial("u01-07", "law-els-institutions", "Who makes and runs the law",
         "Parliament legislates, the government runs the system, and the courts apply and develop the law.",
         ["Parliament", "Government", "Courts and tribunals", "legal professions"],
         "The English legal system",
         [("Parliament", "makes primary legislation"), ("Government", "delegated legislation; runs the justice system"),
          ("Courts and tribunals", "apply and develop the law"), ("The legal professions", "solicitors, barristers, legal executives")])

# u01-08 Court structures and jurisdiction
L.layout("u01-08", "law-court-structure", "The courts of England and Wales",
         "Trial courts decide facts and law; appeal courts mainly review law and procedure.",
         ["Supreme Court", "Court of Appeal (Criminal Division)", "Court of Appeal (Civil Division)", "Crown Court", "High Court", "Magistrates' courts", "County Court", "Family Court"], 2, 4,
         [{"label": "UK Supreme Court", "note": "points of law of general public importance", "col": 0, "row": 0, "cs": 2, "colour": "a5"},
          {"label": "Court of Appeal (Criminal Division)", "col": 0, "row": 1, "colour": "a1"},
          {"label": "Court of Appeal (Civil Division)", "col": 1, "row": 1, "colour": "a3"},
          {"label": "Crown Court", "note": "trial on indictment: judge and jury", "col": 0, "row": 2, "colour": "a1"},
          {"label": "High Court", "note": "King's Bench, Chancery, Family", "col": 1, "row": 2, "colour": "a3"},
          {"label": "Magistrates' courts", "note": "summary and most either-way offences", "col": 0, "row": 3, "colour": "a1"},
          {"label": "County Court and Family Court", "note": "most civil claims; most family proceedings", "col": 1, "row": 3, "colour": "a3"}],
         "The courts of England and Wales. At the top, the UK Supreme Court. Criminal side, from the top: Court of Appeal (Criminal Division), Crown Court, magistrates' courts. Civil side, from the top: Court of Appeal (Civil Division), High Court with King's Bench, Chancery and Family divisions, County Court and Family Court.",
         ["UK Supreme Court: final appeal court; hears points of law of general public importance.",
          "Criminal: magistrates' courts try summary and most either-way offences; the Crown Court tries cases on indictment with a jury; the Court of Appeal (Criminal Division) hears appeals from the Crown Court.",
          "Civil: the County Court hears most civil claims and the Family Court most family proceedings; the High Court has three divisions; the Court of Appeal (Civil Division) hears appeals from the High Court and many County Court decisions."], rowH=72)
L.org("u01-08", "law-high-court-divisions", "The three divisions of the High Court",
      "The Business and Property Courts sit within the High Court.",
      ["King's Bench", "Chancery", "Family", "Administrative Court"],
      [{"id": "hc", "label": "High Court"},
       {"id": "kb", "label": "King's Bench", "parent": "hc"}, {"id": "ch", "label": "Chancery", "parent": "hc"}, {"id": "fam", "label": "Family", "parent": "hc"},
       {"id": "kb1", "label": "Contract and tort", "parent": "kb"}, {"id": "kb2", "label": "Administrative Court: judicial review", "parent": "kb"},
       {"id": "ch1", "label": "Trusts, land, companies", "parent": "ch"}, {"id": "ch2", "label": "Insolvency, intellectual property", "parent": "ch"}],
      "The three divisions of the High Court. King's Bench: contract and tort, and judicial review in the Administrative Court. Chancery: trusts, land, companies, insolvency and intellectual property. Family.",
      ["King's Bench Division: contract, tort, and judicial review in the Administrative Court.",
       "Chancery Division: trusts, land, companies, insolvency and intellectual property.", "Family Division."])

# u01-09 The hierarchy of courts
L.tree("u01-09", "law-does-it-bind", "Does the earlier decision bind?",
       "Ask which court made the earlier decision, and which court is deciding now.",
       ["Privy Council", "persuasive", "Practice Statement", "Young v Bristol Aeroplane"],
       {"q1": Q("Was the earlier decision made by a court in the English hierarchy?", "q2", "n1"),
        "n1": O("Doesn't bind: the Privy Council persuades; European Court of Human Rights judgments must be taken into account (Human Rights Act 1998, s 2)", "warn"),
        "q2": Q("Is the earlier court higher than, or the same as, the court deciding now?", "q3", "n2"),
        "n2": O("Doesn't bind: a lower court's decision persuades at most", "warn"),
        "q3": Q("Is the earlier court higher?", "y", "same"),
        "y": O("Binding: follow its ratio"),
        "same": O("Same court: the Supreme Court may depart (1966 Practice Statement); the Court of Appeal is bound subject to the Young v Bristol Aeroplane Co [1944] exceptions", "warn")})
L.stack("u01-09", "law-court-hierarchy", "Who binds whom",
        "Crown Court, County Court and magistrates' decisions bind no one and are rarely reported.",
        ["Supreme Court", "Court of Appeal", "High Court", "Practice Statement"],
        [("UK Supreme Court", "binds all lower courts; may depart from its own (1966 Practice Statement)"),
         ("Court of Appeal", "binds courts below and, generally, itself"),
         ("High Court", "binds lower courts; a single judge only persuades other High Court judges"),
         ("Crown Court, County Court, magistrates' courts", "bind no one")],
        "binds the courts below")

# u01-10 The doctrine of precedent
L.row("u01-10", "law-precedent-kinds", "Three kinds of precedent",
      "Precedent binds the ratio, not the result.",
      ["Binding", "Persuasive", "Original", "Donoghue v Stevenson"],
      [("Binding", "the ratio of a higher court must be followed"),
       ("Persuasive", "obiter, dissents, lower courts, Privy Council, other common law jurisdictions"),
       ("Original", "the first decision on a point (Donoghue v Stevenson [1932])")])
L.table("u01-10", "law-avoiding-precedent", "Four ways a precedent is not followed",
        "Distinguishing keeps the earlier law; overruling declares it wrong.",
        ["Distinguishing", "Overruling", "Reversing", "Departing", "R v Shivpuri", "Anderton v Ryan", "Balfour v Balfour", "Merritt v Merritt"],
        [("Distinguishing", "material facts differ, so the ratio doesn't apply (Balfour v Balfour; Merritt v Merritt)"),
         ("Overruling", "a later case holds the earlier law wrong (R v Shivpuri overruling Anderton v Ryan)"),
         ("Reversing", "a higher court overturns the decision in the same case on appeal"),
         ("Departing", "a court declines to follow its own earlier decision, where allowed")])
L.pair("u01-10", "law-precedent-pros-cons", "Precedent: strengths and weaknesses",
       "Distinguishing gives flexibility, but fine distinctions can look arbitrary.",
       ["certainty", "consistency", "rigidity", "slow development"], ("Strengths", "Weaknesses"),
       ["certainty", "consistency and fairness", "efficiency", "flexibility through distinguishing"],
       ["rigidity", "complexity and volume of case law", "slow development", "fine distinctions that look arbitrary"])

# u01-11 Ratio decidendi and obiter dicta
L.chain("u01-11", "law-finding-ratio", "Finding the ratio",
        "With several judgments, look for the principle a majority agreed on; there may be no single ratio.",
        ["material facts", "legal question", "necessary", "Wambaugh test", "ratio"],
        [("Material facts", "which facts did the court rely on?"), ("Legal question", "and the answer given"),
         ("Necessary reasoning", "Wambaugh test: invert it; would the decision change?")],
        "The ratio: the legal proposition the outcome depended on")
L.tree("u01-11", "law-ratio-or-obiter", "Ratio or obiter?",
       "Obiter dicta don't bind, but can be highly persuasive, especially from the Supreme Court.",
       ["ratio", "obiter", "Wambaugh test", "R v Howe", "R v Gotts"],
       {"q1": Q("Was the statement necessary to reach the decision on the material facts? (Wambaugh test: if inverted, would the decision change?)", "r", "o"),
        "r": O("Ratio decidendi: binds lower courts"),
        "o": O("Obiter dictum: persuasive only, sometimes highly (R v Howe [1987], followed in R v Gotts [1992])", "warn")})
L.row("u01-11", "law-donoghue-ratio", "Donoghue v Stevenson: ratio and obiter",
      "The ratio is never just “the claimant won”: it is the principle the outcome depended on.",
      ["Donoghue v Stevenson", "Material facts", "Ratio", "neighbour principle", "obiter"],
      [("Material facts", "a product reached a consumer with no chance of intermediate examination, causing injury"),
       ("Ratio (narrow)", "a manufacturer owes the ultimate consumer a duty of reasonable care"),
       ("Obiter", "Lord Atkin's wider neighbour principle, later adopted as a general approach")], rowH=150)

# u01-12 Statutory interpretation
L.grid("u01-12", "law-interpretation-rules", "The approaches to statutory interpretation",
       "Use the older rules as labels for reasoning, not a menu: the purposive approach now dominates.",
       ["Literal rule", "Golden rule", "Mischief rule", "Purposive approach", "Whiteley v Chappell", "Adler v George", "Heydon's Case", "Smith v Hughes", "Quintavalle"],
       ["", "What the court does", "Example"],
       [("Literal rule", "ordinary meaning, even if harsh", "Whiteley v Chappell (1868)"),
        ("Golden rule", "departs from the literal meaning to avoid absurdity", "Adler v George [1964]"),
        ("Mischief rule", "finds the defect the Act remedied, and suppresses it", "Heydon's Case (1584); Smith v Hughes [1960]"),
        ("Purposive approach", "reads words in context to give effect to Parliament's purpose", "R (Quintavalle) [2003]")], rowH=66)
L.table("u01-12", "law-interpretation-aids", "Aids to interpretation",
        "Hansard is an external aid, usable only in limited circumstances.",
        ["Internal", "External", "ejusdem generis", "noscitur a sociis", "expressio unius"],
        [("Internal aids", "long title, headings, the rest of the Act, explanatory notes"),
         ("External aids", "dictionaries, earlier Acts, Law Commission reports, Hansard"),
         ("Language rules", "ejusdem generis; noscitur a sociis; expressio unius est exclusio alterius")])
L.tree("u01-12", "law-pepper-v-hart", "Can the court look at Hansard?",
       "Pepper v Hart [1993]: three conditions, all needed.",
       ["Hansard", "ambiguous", "minister", "Pepper v Hart"],
       {"q1": Q("Is the Act ambiguous?", "q2", "n1"),
        "n1": O("No: read the words in their context", "warn"),
        "q2": Q("Is the statement by the minister or promoter of the bill?", "q3", "n2"),
        "n2": O("No: other speeches in Parliament can't be used", "warn"),
        "q3": Q("Is the statement clear?", "y", "n3"),
        "n3": O("No: an unclear statement doesn't help", "warn"),
        "y": O("Yes: the court may refer to Hansard (Pepper v Hart [1993])")})
L.tree("u01-12", "law-hra-s3-s4", "Reading an Act with Convention rights",
       "A declaration of incompatibility doesn't strike the Act down; the choice stays with Parliament.",
       ["Human Rights Act 1998", "s 3", "declaration of incompatibility", "Ghaidan v Godin-Mendoza"],
       {"q1": Q("Can the Act be read compatibly with Convention rights “so far as it is possible to do so”?", "y", "n"),
        "y": O("Read and give effect to it compatibly (s 3; Ghaidan v Godin-Mendoza [2004])"),
        "n": O("A higher court may make a declaration of incompatibility (s 4)", "warn")})

# u01-13 Parliamentary sovereignty
L.row("u01-13", "law-dicey-limbs", "Dicey's three limbs of sovereignty",
      "Sovereignty is a legal principle: political and practical limits exist, but no court will hold an Act invalid.",
      ["Dicey", "make or unmake any law", "bind its successors", "set aside"],
      [("Parliament can make or unmake any law whatever", None),
       ("No Parliament can bind its successors", None),
       ("No court or person can override or set aside an Act", None)], rowH=100)
L.tree("u01-13", "law-implied-repeal", "When does a later Act repeal an earlier one?",
       "Implied repeal works only to the extent of the inconsistency.",
       ["Implied repeal", "constitutional statute", "Ellen Street Estates", "Thoburn v Sunderland City Council"],
       {"q1": Q("Is the later Act inconsistent with the earlier one?", "q2", "n1"),
        "n1": O("No repeal: both Acts stand"),
        "q2": Q("Is the earlier Act an ordinary statute (not a constitutional statute)?", "y", "c"),
        "y": O("Impliedly repealed to the extent of the inconsistency (Ellen Street Estates v Minister of Health [1934])", "warn"),
        "c": O("Not impliedly repealed: only express words or necessary implication will do (Thoburn v Sunderland City Council [2002])")})
L.table("u01-13", "law-sovereignty-challenges", "Challenges to sovereignty",
        "None of these lets a court hold an Act of Parliament invalid today.",
        ["Factortame", "Human Rights Act 1998", "Sewel convention", "Jackson v Attorney General"],
        [("EU membership", "Acts disapplied for EU law (Factortame (No 2) [1991]); ended with Brexit"),
         ("Human Rights Act 1998", "interpret compatibly or declare incompatibility; no striking down"),
         ("Devolution", "the Sewel convention isn't legally enforceable (Miller [2017])"),
         ("The rule of law", "obiter suggestions of limits (Jackson v Attorney General [2005])")])

# u01-14 The rule of law
L.row("u01-14", "law-rule-of-law-accounts", "Three accounts of the rule of law",
      "The rule of law is both an interpretive principle and a standard for criticising government.",
      ["Dicey", "Raz", "Bingham"],
      [("Dicey", "no punishment without a breach of law proved in the ordinary courts; equality before the law"),
       ("Raz", "a formal account: laws prospective, open, clear, stable, applied by independent courts"),
       ("Bingham", "eight principles: accessible law, equality, human rights, access to justice")], rowH=150)
L.table("u01-14", "law-rule-of-law-cases", "The rule of law in the courts",
        "Each case limits what the state can do without legal authority.",
        ["Entick v Carrington", "M v Home Office", "UNISON", "Miller"],
        [("Entick v Carrington (1765)", "officials need legal authority to interfere with property: no general warrants"),
         ("M v Home Office [1994]", "ministers can be held in contempt of court"),
         ("R (UNISON) v Lord Chancellor [2017]", "tribunal fees that blocked access to justice were unlawful"),
         ("R (Miller) v The Prime Minister [2019]", "prorogation that frustrated Parliament without justification was unlawful")])

# u01-15 Separation of powers
L.radial("u01-15", "law-three-branches", "The three branches of state",
         "The UK model is checks and balances, not strict separation.",
         ["Legislature", "Executive", "Judiciary"],
         "State power",
         [("Legislature", "Parliament makes law"), ("Executive", "government runs the state; delegated legislation"),
          ("Judiciary", "courts interpret and apply law")], offset=90)
L.table("u01-15", "law-powers-overlap", "Where the branches overlap, and the 2005 reforms",
        "The Constitutional Reform Act 2005 strengthened the separation without making it strict.",
        ["Constitutional Reform Act 2005", "Lord Chancellor", "Judicial Appointments Commission", "Supreme Court"],
        [("Ministers sit in Parliament", "and the government usually controls the Commons"),
         ("Ministers make delegated legislation", "an executive branch making law"),
         ("Before 2009, the Lord Chancellor", "was judge, minister and Speaker of the Lords"),
         ("Constitutional Reform Act 2005", "Lord Chief Justice heads the judiciary; Judicial Appointments Commission; UK Supreme Court")])

# u01-16 Judicial independence
L.radial("u01-16", "law-judicial-independence", "How judicial independence is protected",
         "Independence is institutional: it protects the judiciary as a whole.",
         ["Security of tenure", "Salaries", "Statutory duty", "Independent appointments", "Immunity", "Conventions"],
         "Judicial independence",
         [("Security of tenure", "removal only on an address of both Houses"), ("Salaries", "Consolidated Fund; can't be cut"),
          ("Statutory duty", "Constitutional Reform Act 2005, s 3"), ("Independent appointments", "Judicial Appointments Commission"),
          ("Immunity", "for judicial acts in good faith"), ("Conventions", "ministers don't criticise judges")])
L.tree("u01-16", "law-can-judge-sit", "Can this judge sit?",
       "Impartiality is individual: it protects the parties in a particular case.",
       ["actual bias", "automatic disqualification", "apparent bias", "fair-minded and informed observer", "ex p Pinochet"],
       {"q1": Q("Is the judge free of any interest in the outcome?", "q2", "n1"),
        "n1": O("Automatic disqualification (R v Bow Street Magistrate, ex p Pinochet (No 2) [2000])", "bad"),
        "q2": Q("Is the judge free of actual bias?", "q3", "n2"),
        "n2": O("Must not sit: actual bias", "bad"),
        "q3": Q("Would a fair-minded and informed observer see no real possibility of bias?", "y", "n3"),
        "n3": O("Must not sit: apparent bias", "bad"),
        "y": O("The judge may sit")})

# u01-17 Parliament and the legislative process
L.chain("u01-17", "law-bill-stages", "How a bill becomes an Act",
        "An Act isn't necessarily in force on Royal Assent: always check commencement.",
        ["First reading", "Second reading", "Committee stage", "Report stage", "Third reading", "Ping-pong", "Royal Assent"],
        [("First reading", "formal, no debate"), ("Second reading", "debate on the principle"),
         ("Committee stage", "line-by-line scrutiny"), ("Report stage", "the whole House on amendments"),
         ("Third reading", "final debate"), ("The other House, then ping-pong", "same stages; amendments to and fro")],
        "Royal Assent: the bill becomes an Act")
L.table("u01-17", "law-kinds-of-bill", "Four kinds of bill",
        "Most public bills are government bills; few Private Members' bills pass without government support.",
        ["Public bills", "Private Members' bills", "Private bills", "Hybrid bills"],
        [("Public bills", "change the general law"), ("Private Members' bills", "introduced by backbenchers"),
         ("Private bills", "affect particular people or places"), ("Hybrid bills", "public bills affecting private interests (HS2)")])
L.tree("u01-17", "law-parliament-acts", "Can a bill pass without the Lords?",
       "The Hunting Act 2004 passed this way, and was upheld in R (Jackson) v Attorney General [2005].",
       ["Parliament Act 1911, s 2", "public Bill", "two successive sessions", "Royal Assent", "Hunting Act 2004"],
       {"q1": Q("Have the Lords rejected the bill?", "q2", "n1"),
        "n1": O("Normal passage to Royal Assent"),
        "q2": Q("Is it a public Bill that doesn't extend Parliament's life?", "q3", "n2"),
        "n2": O("The Parliament Acts can't be used", "bad"),
        "q3": Q("Has the Commons passed it in two successive sessions, a year after its first second reading?", "y", "n3"),
        "n3": O("Not yet: the Lords can still delay it", "warn"),
        "y": O("Royal Assent without Lords consent (Parliament Act 1911, s 2, as amended by the Parliament Act 1949)")})

# u01-18 Delegated legislation
L.row("u01-18", "law-delegated-forms", "Forms of delegated legislation",
      "Parliament delegates to save time, handle technical detail, change law quickly and use expertise.",
      ["Statutory instruments", "Orders in Council", "Byelaws", "Procedure rules"],
      [("Statutory instruments", "made by ministers: the commonest form"), ("Orders in Council", "the King on Privy Council advice"),
       ("Byelaws", "local authorities and public bodies"), ("Procedure rules", "such as the Civil Procedure Rules")])
L.table("u01-18", "law-delegated-controls", "Controls on delegated legislation",
        "Henry VIII powers and skeleton bills weaken these controls.",
        ["negative procedure", "affirmative procedure", "Joint Committee on Statutory Instruments", "ultra vires"],
        [("Negative procedure", "law unless annulled within 40 days"),
         ("Affirmative procedure", "needs approval by Parliament"),
         ("Scrutiny committees", "Joint Committee on Statutory Instruments; Secondary Legislation Scrutiny Committee"),
         ("Judicial review", "for being ultra vires, substantive or procedural")])
L.tree("u01-18", "law-si-valid", "Is the statutory instrument valid?",
       "That's what makes delegated legislation reviewable when Acts are not.",
       ["parent Act", "Substantive", "Procedural", "ultra vires", "Public Law Project"],
       {"q1": Q("Is it within the powers the parent Act grants?", "q2", "n1"),
        "n1": O("Substantive ultra vires (R (Public Law Project) v Lord Chancellor [2016])", "bad"),
        "q2": Q("Was it made by the procedure the parent Act requires?", "y", "n2"),
        "n2": O("Procedural ultra vires", "bad"),
        "y": O("Valid delegated legislation")})

# u01-19 The judiciary
L.stack("u01-19", "law-judges", "Who the judges are",
        "Magistrates sit in benches of two or three with a legally qualified legal adviser.",
        ["Superior judges", "Inferior judges", "Magistrates"],
        [("Superior judges", "Supreme Court Justices, Lords and Lady Justices of Appeal, High Court judges"),
         ("Inferior judges", "circuit judges, recorders, district judges, tribunal judges"),
         ("Magistrates (justices of the peace)", "unpaid lay volunteers")],
        "more senior")
L.row("u01-19", "law-judicial-appointment", "Becoming and leaving the bench",
      "The Judicial Appointments Commission may use the equal merit provision.",
      ["Judicial Appointments Commission", "seven years", "75"],
      [("Selection", "Judicial Appointments Commission, on merit, after fair and open competition"),
       ("Eligibility", "years of post-qualification experience: seven for the High Court"),
       ("Retirement", "mandatory at 75 since 2022")])
L.row("u01-19", "law-judicial-heads", "Heads of the judiciary",
      "The Lord Chief Justice is head of the judiciary of England and Wales.",
      ["Lord Chief Justice", "Master of the Rolls", "President of the Supreme Court"],
      [("Lord Chief Justice", "head of the judiciary of England and Wales"), ("Master of the Rolls", "heads civil justice"),
       ("President of the Supreme Court", "leads that court")], rowH=100)

# u01-20 Tribunals
L.layout("u01-20", "law-tribunal-structure", "The tribunal system",
         "Appeals on law go from the Upper Tribunal to the Court of Appeal, with permission.",
         ["First-tier Tribunal", "Upper Tribunal", "Employment tribunals", "Employment Appeal Tribunal", "Court of Appeal"], 2, 3,
         [{"label": "Court of Appeal", "note": "with permission, on points of law", "col": 0, "row": 0, "cs": 2, "colour": "a5"},
          {"label": "Upper Tribunal", "note": "appeals on law; some judicial review", "col": 0, "row": 1, "colour": "a1"},
          {"label": "Employment Appeal Tribunal", "col": 1, "row": 1, "colour": "a3"},
          {"label": "First-tier Tribunal", "note": "chambers: Social Entitlement, Immigration and Asylum, Tax, Property", "col": 0, "row": 2, "colour": "a1"},
          {"label": "Employment tribunals", "note": "outside the two tiers", "col": 1, "row": 2, "colour": "a3"}],
         "The tribunal system. The First-tier Tribunal, organised in chambers, sits below the Upper Tribunal, which hears appeals on points of law. Employment tribunals sit below the Employment Appeal Tribunal, outside the two-tier structure. Appeals on law from both go to the Court of Appeal, with permission.",
         ["First-tier Tribunal: most first-instance tribunal cases, in chambers such as Social Entitlement, Immigration and Asylum, Tax and Property.",
          "Upper Tribunal: appeals on points of law from the First-tier Tribunal, and some judicial review; a superior court of record.",
          "Employment tribunals and the Employment Appeal Tribunal sit outside the two-tier structure.",
          "Appeals on law go on to the Court of Appeal, with permission."], rowH=80)
L.pair("u01-20", "law-tribunals-for-against", "Tribunals: for and against",
       "Inequality of arms matters when the state or an employer is represented and the individual isn't.",
       ["expertise", "speed", "informality", "legal aid", "inequality of arms"], ("For", "Against"),
       ["expertise", "speed and lower cost", "informality"],
       ["limited legal aid", "inequality of arms", "delays in some chambers"])

# u01-21 Alternative dispute resolution
L.stack("u01-21", "law-adr-forms", "Forms of ADR, from party-led to binding",
        "Arbitration is enforceable like a judgment, with very limited appeal.",
        ["Negotiation", "Mediation", "Conciliation", "Early neutral evaluation", "Adjudication", "Arbitration"],
        [("Negotiation", "the parties settle directly"), ("Mediation", "a neutral helps; non-binding unless they sign"),
         ("Conciliation", "the conciliator may suggest terms (ACAS)"), ("Early neutral evaluation", "a non-binding view of the merits"),
         ("Adjudication", "fast, interim-binding: construction"), ("Arbitration", "binding private decision (Arbitration Act 1996)")],
        "more binding")
L.table("u01-21", "law-courts-and-adr", "How the courts push ADR",
        "ADR is part of the justice system, not an alternative to it.",
        ["Pre-action protocols", "Halsey", "Churchill v Merthyr Tydfil County Borough Council", "Small claims"],
        [("Pre-action protocols", "parties must consider ADR; unreasonable refusal costs (Halsey [2004])"),
         ("Churchill [2023]", "courts can order non-court dispute resolution, if proportionate"),
         ("Civil Procedure Rules, October 2024", "amended to reflect Churchill"),
         ("Small claims", "routinely referred to the free mediation service")])

# u01-22 Legal institutions and regulators
L.org("u01-22", "law-legal-regulators", "Who regulates legal services",
      "The Legal Services Board oversees the approved regulators (Legal Services Act 2007).",
      ["Legal Services Board", "Solicitors Regulation Authority", "Bar Standards Board", "approved regulators"],
      [{"id": "lsb", "label": "Legal Services Board"},
       {"id": "sra", "label": "Solicitors Regulation Authority", "parent": "lsb"},
       {"id": "bsb", "label": "Bar Standards Board", "parent": "lsb"},
       {"id": "oth", "label": "Other approved regulators", "parent": "lsb"},
       {"id": "s1", "label": "Solicitors and firms", "parent": "sra"}, {"id": "b1", "label": "Barristers", "parent": "bsb"},
       {"id": "o1", "label": "Legal executives, conveyancers, costs lawyers, notaries", "parent": "oth"}],
      "Who regulates legal services. The Legal Services Board oversees the approved regulators: the Solicitors Regulation Authority for solicitors and firms, the Bar Standards Board for barristers, and other approved regulators for chartered legal executives, licensed conveyancers, costs lawyers and notaries.",
      ["Legal Services Board: oversees the approved regulators and sets regulatory objectives.",
       "Solicitors Regulation Authority: regulates solicitors and firms.", "Bar Standards Board: regulates barristers.",
       "Other approved regulators cover chartered legal executives, licensed conveyancers, costs lawyers, notaries, and patent and trade mark attorneys."])
L.table("u01-22", "law-which-body", "Which body deals with it?",
        "Regulators deal with conduct and standards; the Legal Ombudsman deals with service complaints.",
        ["Legal Ombudsman", "Solicitors Disciplinary Tribunal", "Law Commission", "Crown Prosecution Service", "Legal Aid Agency"],
        [("Poor service from a lawyer", "Legal Ombudsman: can order redress"),
         ("Serious misconduct by a solicitor", "Solicitors Disciplinary Tribunal"),
         ("Reforming the law", "Law Commission"),
         ("Prosecuting crime", "Crown Prosecution Service"),
         ("Administering legal aid", "Legal Aid Agency")], head=("The matter", "The body"))
L.row("u01-22", "law-reserved-activities", "The six reserved legal activities",
      "Only authorised persons may carry them on (Legal Services Act 2007, s 12).",
      ["Reserved legal activities", "rights of audience", "conduct of litigation", "probate activities", "notarial activities"],
      [("Rights of audience", None), ("Conduct of litigation", None), ("Reserved instrument activities", None),
       ("Probate activities", None), ("Notarial activities", None), ("Administration of oaths", None)], rowH=90)

# u01-23 The legal profession
L.grid("u01-23", "law-solicitors-barristers", "Solicitors and barristers",
       "Solicitors manage the matter and the client; barristers provide specialist advocacy and opinion.",
       ["Solicitors", "Barristers", "SRA", "BSB", "cab-rank rule", "higher rights of audience"],
       ["", "Solicitors", "Barristers"],
       [("Work", "advise clients directly; draft; run transactions and litigation", "specialist advocacy and advice"),
        ("Instructed by", "clients directly", "solicitors, or the public under public access"),
        ("Court work", "higher rights of audience as solicitor-advocates", "the cab-rank rule applies"),
        ("Regulator", "SRA", "BSB; senior barristers may become KC")], rowH=66)
L.row("u01-23", "law-other-lawyers", "Other legal professionals",
      "Alternative business structures allow non-lawyer ownership of legal businesses.",
      ["Chartered legal executives", "Licensed conveyancers", "costs lawyers", "notaries", "Alternative business structures"],
      [("Chartered legal executives", "can run practices and become judges"), ("Licensed conveyancers", None),
       ("Costs lawyers and notaries", None), ("Alternative business structures", "non-lawyer ownership")])

# u01-24 Access to justice
L.row("u01-24", "law-justice-barriers", "Barriers to justice",
      "Early advice stops problems escalating, which is why advice deserts matter.",
      ["Cost", "Complexity", "Delay", "Advice deserts", "Digital exclusion"],
      [("Cost", "fees and the other side's costs"), ("Complexity", "procedure and language"), ("Delay", "court backlogs"),
       ("Advice deserts", "no local housing or immigration advice"), ("Digital exclusion", "services moving online")], rowH=130)
L.table("u01-24", "law-widening-access", "Ways of widening access",
        "The courts also protect access: R v Lord Chancellor, ex p Witham [1998]; R (UNISON) v Lord Chancellor [2017].",
        ["conditional fee agreements", "Pro bono", "Small claims", "McKenzie friends"],
        [("Funding", "legal aid; conditional fee agreements; damages-based agreements; insurance; unions"),
         ("Free advice", "pro bono: law centres, university law clinics, the Bar's Advocate scheme"),
         ("Cheaper procedure", "small claims track; online money claims; fixed recoverable costs"),
         ("Support in court", "McKenzie friends may help litigants in person, but usually not speak")])

# u01-25 Legal aid
L.tree("u01-25", "law-civil-legal-aid", "Is civil legal aid available?",
       "LASPO cut civil legal aid sharply: most personal injury, contract and employment cases are out of scope.",
       ["Schedule 1", "LASPO", "Exceptional case funding", "means test", "merits test"],
       {"q1": Q("Is the matter in Schedule 1 to LASPO?", "q2", "n1"),
        "n1": O("Out of scope, unless exceptional case funding (s 10) because refusal would breach Convention rights", "warn"),
        "q2": Q("Does the client pass the means test?", "q3", "n2"),
        "n2": O("No civil legal aid", "bad"),
        "q3": Q("Does the case pass the merits test?", "y", "n3"),
        "n3": O("No civil legal aid", "bad"),
        "y": O("Civil legal aid")})
L.table("u01-25", "law-criminal-legal-aid", "Criminal legal aid",
        "Police station advice is free and not means-tested: make sure detained clients know.",
        ["police station", "interests of justice test", "means test", "contributions"],
        [("Advice at the police station", "free to anyone detained, whatever their means"),
         ("Representation", "the interests of justice test and, in most cases, a means test"),
         ("Crown Court", "defendants may pay contributions")])
L.grid("u01-25", "law-legal-aid-scope", "Civil legal aid: in and out of scope",
       "Scope is fixed by Schedule 1 to LASPO.",
       ["Schedule 1", "domestic abuse", "personal injury", "clinical negligence"],
       ["", "In scope (examples)", "Out of scope (examples)"],
       [("Family", "cases involving domestic abuse or child protection", "private disputes without evidence of abuse"),
        ("Home and money", "housing or debt where a home is at risk", "contract"),
        ("Other", "some immigration and asylum; mental health; judicial review", "most personal injury; clinical negligence; employment")], rowH=70)

# u01-26 Legal research and authority
L.stack("u01-26", "law-order-of-authority", "The order of authority",
        "Good research ends with an answer and its authority, checked as current law.",
        ["Statute", "Binding case law", "Persuasive case law", "Secondary sources"],
        [("Statute", "as amended and in force, and delegated legislation"),
         ("Binding case law", "from the highest relevant court"),
         ("Persuasive case law", "obiter, lower courts, Privy Council, other jurisdictions"),
         ("Secondary sources", "practitioner texts, textbooks, journals, Law Commission reports")],
        "more authoritative")
L.row("u01-26", "law-good-law-checks", "Is it still good law?",
      "Anderton v Ryan [1985] was overruled within a year by R v Shivpuri [1987]: citing it alone would mislead.",
      ["in force", "overruled", "citator", "jurisdiction", "reported"],
      [("In force and as amended?", "legislation.gov.uk, revised version"), ("Overruled, doubted or distinguished?", "check a citator"),
       ("Right jurisdiction?", "a Scottish case only persuades"), ("Reported, and where?", "prefer the official Law Reports")])

# u01-27 Case law analysis
L.chain("u01-27", "law-case-method", "A method for analysing a case",
        "A good case note is short: the facts that matter, the principle, and one line on significance.",
        ["Facts", "Issue", "Decision", "Reasoning", "Significance"],
        [("Facts", "which mattered?"), ("Issue", "the legal question"), ("Decision", "the answer and the order"),
         ("Reasoning", "authorities followed or distinguished"), ("Ratio and obiter", None)],
        "Significance: how it changes or confirms the law")
L.table("u01-27", "law-carlill-brief", "Briefing Carlill v Carbolic Smoke Ball Co",
        "Carlill v Carbolic Smoke Ball Co [1893] 1 QB 256 (CA), briefed with the method.",
        ["Carlill v Carbolic Smoke Ball Co", "unilateral", "consideration"],
        [("Facts", "£100 promised to anyone catching flu after using the ball; £1,000 deposited"),
         ("Issue", "was there a binding contract with Mrs Carlill?"),
         ("Decision", "yes: the company was liable"),
         ("Reasoning", "a unilateral offer to the world, accepted by performance; using the ball was consideration"),
         ("Significance", "offers can be made to the world; unilateral contracts are accepted by performance")])
L.row("u01-27", "law-law-report-parts", "Reading a law report",
      "The headnote is the reporter's summary: useful, never authoritative.",
      ["Citation", "Headnote", "Judgments", "Order"],
      [("Citation and court", "year, report, level of authority"), ("Headnote", "useful, never authoritative"),
       ("Facts and history", "how the case got here"), ("Judgments", "leading, concurring, dissenting"),
       ("Order", "appeal allowed or dismissed")])

# u01-28 Legal citation and referencing
L.row("u01-28", "law-neutral-citation", "Reading a neutral citation: [2019] UKSC 41",
      "Neutral citations, used since 2001, are issued by the court and independent of any law report.",
      ["Neutral citation", "[2019] UKSC 41"],
      [("[2019]", "the year"), ("UKSC", "the court: the UK Supreme Court"), ("41", "the judgment's number that year")], rowH=100)
L.table("u01-28", "law-oscola-forms", "OSCOLA forms at a glance",
        "Always cite what you have actually read.",
        ["OSCOLA", "[1932] AC 562", "Human Rights Act 1998, s 3", "SI 1998/3132"],
        [("Case, neutral and report", "R (Miller) v The Prime Minister [2019] UKSC 41, [2020] AC 373"),
         ("Law report", "[1932] AC 562: year, report, first page"),
         ("Act", "Human Rights Act 1998, s 3: no comma before the year"),
         ("Statutory instrument", "Civil Procedure Rules 1998, SI 1998/3132, r 3.4"),
         ("Book", "Author, Title (edition, Publisher year) page")])

# u01-29 Legal writing
L.chain("u01-29", "law-irac", "IRAC: structuring a problem answer",
        "Every paragraph does one job: state a rule, apply it, or conclude.",
        ["IRAC", "Issue", "Rule", "Application", "Conclusion"],
        [("Issue", "the legal question raised by the facts"), ("Rule", "the statute or case, with authority"),
         ("Application", "the rule applied to these facts")],
        "Conclusion: the answer, stated plainly")
L.table("u01-29", "law-writing-faults", "Common faults and their fixes",
        "“It is possible that the client may potentially have a claim” becomes “Mrs Patel has a strong claim in negligence”.",
        ["Narrating the facts", "Stating the law without applying it", "Hedging", "Legalese", "Plain English"],
        [("Narrating the facts at length", "analyse only the facts that matter"),
         ("Stating the law without applying it", "apply each rule to these facts"),
         ("Hedging every sentence", "answer first, then support it"),
         ("Legalese (“hereinafter”)", "Plain English: short sentences, active voice")], head=("Fault", "Fix"))

# u01-30 Introduction to legal argument
L.chain("u01-30", "law-argument-structure", "The structure of a legal argument",
        "Address your weakest point before your opponent does.",
        ["Proposition", "Authority", "Application", "Counter-argument", "Rebuttal", "Conclusion"],
        [("Proposition", "what the court should decide"), ("Authority", "why the law supports it"),
         ("Application", "why these facts fit"), ("Counter-argument", "the strongest opposing point"),
         ("Rebuttal", "why it doesn't defeat yours")],
        "Conclusion: the order you seek")
L.radial("u01-30", "law-argument-building-blocks", "Building blocks of legal argument",
         "Policy is most persuasive when courts have used it before.",
         ["Rules", "Analogy", "Interpretation", "Policy", "Principle"],
         "A legal argument",
         [("Rules", "statute and binding ratio"), ("Analogy", "like cases alike"), ("Interpretation", "words, context, purpose"),
          ("Policy", "floodgates, certainty, fairness"), ("Principle", "rule of law, autonomy")], offset=0)

L.save()
