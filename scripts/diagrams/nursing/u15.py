"""Nursing u15: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u15")
B.reuse("u15-09", "nurs-pressure-ulcer-categories", "Pressure ulcer categories, by depth")
B.save()
