"""Nursing u09: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u09")
B.reuse("u09-03", "nurs-abcde", "The ABCDE approach")
B.reuse("u09-05", "nurs-news2-response", "NEWS2: from score to response")
B.reuse("u09-05", "nurs-news2-spo2-scale1", "NEWS2 oxygen saturation, scale 1")
B.reuse("u09-06", "nurs-sepsis-six", "The Sepsis Six")
B.reuse("u09-07", "nurs-shock-types", "Four types of shock")
B.reuse("u09-12", "nurs-fast", "FAST: recognising a stroke")
B.reuse("u09-13", "nurs-aki-causes", "Where acute kidney injury starts")
B.reuse("u09-17", "nurs-adult-bls", "Adult basic life support, in order")
B.reuse("u09-25", "nurs-abcde", "The ABCDE approach")
B.mk("u09-08", "nurs-resp-failure-types", "decision-tree", "Type 1 or type 2 respiratory failure?",
     "Both types have a low PaO2; the carbon dioxide tells them apart. A high PaCO2 means the person isn't ventilating enough, and with acidosis that points to NIV rather than CPAP.",
     "A decision from the blood gas: is PaO2 below about 8 kPa? If not, this is not respiratory failure by this definition. If it is, is PaCO2 above about 6.5 kPa? If not, type 1 (hypoxaemic) failure from a gas exchange problem; if it is, type 2 (hypercapnic) failure from inadequate ventilation.",
     ["Respiratory failure means a low PaO2, below about 8 kPa.", "Type 1 (hypoxaemic): normal or low PaCO2, from problems with gas exchange such as pneumonia, pulmonary oedema, pulmonary embolism or ARDS; high-flow nasal oxygen or CPAP may be used.",
      "Type 2 (hypercapnic): PaCO2 above about 6.5 kPa, from inadequate ventilation such as a COPD exacerbation, exhaustion, opioid toxicity or neuromuscular weakness; NIV is used when there is acidosis."],
     terms=["Type 1", "hypoxaemic", "Type 2", "hypercapnic", "PaO2", "PaCO2", "8 kPa", "6.5 kPa", "gas exchange", "inadequate ventilation", "COPD", "CPAP", "NIV"],
     start="o2", nodes={"o2": {"q": "Is PaO2 below about 8 kPa?", "yes": "co2", "no": "none"},
                        "none": {"outcome": "Not respiratory failure by this definition: interpret against the oxygen given", "tone": "neutral"},
                        "co2": {"q": "Is PaCO2 above about 6.5 kPa?", "yes": "t2", "no": "t1"},
                        "t1": {"outcome": "Type 1 (hypoxaemic): gas exchange problem, e.g. pneumonia, PE; oxygen, high-flow or CPAP", "tone": "warn"},
                        "t2": {"outcome": "Type 2 (hypercapnic): inadequate ventilation, e.g. COPD, opioids; NIV if acidotic", "tone": "bad"}})

B.save()
