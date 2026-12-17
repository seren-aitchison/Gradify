"""Nursing u16: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u16")
B.reuse("u16-14", "nurs-ebp-steps", "Five steps of evidence-based practice")
B.reuse("u16-23", "nurs-delegation-checks", "Six checks before you delegate")
B.reuse("u16-24", "nurs-proctor-functions", "Proctor's three functions of supervision")
B.save()
