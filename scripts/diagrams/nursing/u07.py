"""Nursing u07: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u07")
B.reuse("u07-01", "nurs-nursing-process", "The nursing process")
B.reuse("u07-07", "nurs-ebp-steps", "Five steps of evidence-based practice")
B.reuse("u07-24", "nurs-delegation-checks", "Six checks before you delegate")
B.reuse("u07-25", "nurs-sbar", "SBAR: escalating clearly")
B.reuse("u07-23", "nurs-abcde", "The ABCDE approach")
B.save()
