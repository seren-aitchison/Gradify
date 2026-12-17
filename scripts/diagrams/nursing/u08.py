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
B.save()
