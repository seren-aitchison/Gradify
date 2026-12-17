"""Nursing u08: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u08")
B.reuse("u08-07", "nurs-chain-of-infection", "The chain of infection")
B.reuse("u08-08", "nurs-sicps", "The ten standard infection control precautions")
B.reuse("u08-12", "nurs-antt-choice", "Standard or surgical ANTT?")
B.reuse("u08-21", "nurs-sepsis-six", "The Sepsis Six")
B.reuse("u08-22", "bio-resistance-selection", "How antibiotic resistance spreads")
B.mk("u08-13", "nurs-spaulding", "layers", "The Spaulding classification",
     "The risk an item carries depends on what it touches, and that sets how far it must be decontaminated: the deeper it goes, the higher the standard.",
     "Three layers from high to low risk. High risk (critical) items enter sterile tissue or the vascular system and need sterilisation. Medium risk (semi-critical) items touch mucous membranes or non-intact skin and need high-level disinfection or sterilisation. Low risk (non-critical) items touch intact skin and need cleaning.",
     ["High risk (critical): surgical instruments, implants and needles enter sterile tissue or the vascular system; they need sterilisation.",
      "Medium risk (semi-critical): some endoscopes and vaginal specula touch mucous membranes or non-intact skin; they need high-level disinfection or sterilisation.",
      "Low risk (non-critical): blood pressure cuffs and stethoscopes touch intact skin; they need cleaning, and disinfection if contaminated."],
     terms=["High risk", "critical", "sterilisation", "Medium risk", "semi-critical", "mucous membranes", "disinfection", "Low risk", "non-critical", "intact skin", "cleaning"],
     shape="stack", count=3, expect=["High risk (critical)", "Medium risk (semi-critical)", "Low risk (non-critical)"],
     items=[{"label": "High risk (critical)", "detail": "enters sterile tissue or blood (instruments, implants, needles): sterilise", "colour": "bad"},
            {"label": "Medium risk (semi-critical)", "detail": "mucous membranes or non-intact skin (endoscopes, specula): high-level disinfection or sterilise", "colour": "a3"},
            {"label": "Low risk (non-critical)", "detail": "intact skin (BP cuffs, stethoscopes): clean; disinfect if contaminated", "colour": "good"}])

B.save()
