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
B.save()
