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
B.mk("u17-17", "nurs-negligence-elements", "process", "The four elements of negligence",
     "The claimant must prove every element on the balance of probabilities. A clear breach is not enough: in Barnett the man would have died anyway, so causation failed.",
     "A chain of four elements: a duty of care was owed; it was breached, judged by Bolam and Bolitho; the breach caused the harm; and the harm was a reasonably foreseeable type of damage. All four must be proved on the balance of probabilities.",
     ["Duty of care was owed.", "The duty was breached: care fell below the standard of a reasonably competent practitioner (Bolam and Bolitho).",
      "The breach caused the harm. In Barnett v Chelsea and Kensington, the man would have died anyway, so causation failed.", "The harm was a reasonably foreseeable type of damage.", "The claimant must prove each element on the balance of probabilities."],
     terms=["Duty of care", "breached", "Bolam", "Bolitho", "caused", "reasonably foreseeable", "damage", "balance of probabilities", "Barnett"],
     kind="chain", expect=["Duty of care", "Breach", "Causation", "Foreseeable damage"],
     steps=[{"label": "Duty of care", "note": "was owed"}, {"label": "Breach", "note": "below a reasonably competent practitioner (Bolam, Bolitho)"},
            {"label": "Causation", "note": "the breach caused the harm (Barnett: it didn't)"}, {"label": "Foreseeable damage", "note": "a reasonably foreseeable type of harm"}],
     end="Each element proved on the balance of probabilities")

B.save()
