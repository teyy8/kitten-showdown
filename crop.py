"""Reproduce entry.jpg from the source photo.

The source photo is Yu's AI-generated ginger-kitten picture, 1206x1206 JPEG
(kitten asleep on its back on a white knitted cardigan). It is already
square, so it is resized to 1024x1024, JPEG quality 92.

Usage: place the source photo beside this file as source.jpg, then run:
    python3 crop.py
"""
from PIL import Image

SRC = "source.jpg"
OUT = "entry.jpg"

im = Image.open(SRC).convert("RGB")
w, h = im.size
assert (w, h) == (1206, 1206), f"unexpected source size {w}x{h}"
resized = im.resize((1024, 1024), Image.LANCZOS)
resized.save(OUT, quality=92)
print(f"{OUT}: {resized.size[0]}x{resized.size[1]}")
