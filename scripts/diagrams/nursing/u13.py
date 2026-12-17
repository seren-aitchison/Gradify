"""Nursing u13: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u13")
B.reuse("u13-10", "nurs-valid-consent", "Is this consent valid?")
B.save()
