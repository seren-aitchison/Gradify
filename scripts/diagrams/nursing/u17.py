"""Nursing u17: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u17")
B.reuse("u17-02", "nurs-nmc-code-themes", "The four themes of the NMC Code")
B.reuse("u17-04", "nurs-valid-consent", "Is this consent valid?")
B.reuse("u17-05", "nurs-capacity-assessment", "Assessing capacity under the MCA 2005")
B.reuse("u17-13", "nurs-sharing-information", "Four lawful routes to sharing confidential information")
B.reuse("u17-16", "nurs-candour-steps", "When something goes wrong: the professional duty of candour")
B.reuse("u17-18", "nurs-accountability-arenas", "Four arenas of accountability")
B.reuse("u17-23", "nurs-four-principles", "The four principles of biomedical ethics")
B.save()
