"""Nursing school 2, anatomy and physiology. Most systems reuse the checked biology diagrams (placed with `also`);
the clinical diagrams are drawn here."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u02")
for lid, d, shows in [
    ("u02-03", "bio-negative-feedback", "a negative feedback loop"),
    ("u02-06", "bio-sarcomere", "the sarcomere shortening as filaments slide"),
    ("u02-06", "bio-elbow-joint", "biceps and triceps as an antagonistic pair"),
    ("u02-07", "bio-action-potential", "an action potential"),
    ("u02-07", "bio-gcse-reflex-arc", "a reflex arc"),
    ("u02-10", "bio-gcse-heart-path", "the route of blood through the heart"),
    ("u02-10", "bio-gcse-double-circulation", "the double circulation"),
    ("u02-11", "bio-gcse-blood-components", "what blood is made of"),
    ("u02-11", "bio-gcse-blood-vessels", "artery, vein and capillary"),
    ("u02-12", "bio-airway", "the path of air to the alveoli"),
    ("u02-13", "bio-oxygen-dissociation", "the oxygen dissociation curve and the Bohr shift"),
    ("u02-14", "bio-gut", "the path of food through the gut"),
    ("u02-15", "bio-gcse-insulin-glucagon", "insulin and glucagon"),
    ("u02-16", "bio-gcse-kidney-steps", "how the kidneys make urine"),
    ("u02-18", "bio-gcse-endocrine-glands", "where the endocrine glands are"),
    ("u02-19", "bio-menstrual-cycle", "the menstrual cycle hormones"),
    ("u02-20", "bio-inflammation", "acute inflammation"),
    ("u02-20", "bio-immune-response", "primary and secondary immune responses"),
    ("u02-22", "bio-gcse-adh-feedback", "ADH and water balance"),
    ("u02-25", "bio-thermoregulation", "keeping core temperature near 37 °C"),
    ("u02-29", "bio-gram-walls", "Gram-positive and Gram-negative walls"),
    ("u02-30", "bio-pedigree-recessive", "an autosomal recessive pedigree"),
]:
    B.reuse(lid, d, shows)
B.save()
