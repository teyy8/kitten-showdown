"""Reproduce entry.jpg from the source photo.

The source photo is Yu's AI-generated ginger-kitten picture, 1025x1534 JPEG.
A square crop cannot hold the whole stretched-out kitten top to bottom
(1534 px tall), so the crop is centred on the face and paws: crop box
(0, 240, 1025, 1265), then resize to 1024x1024, JPEG quality 92.

Usage: place the source photo beside this file as source.jpg, then run:
    python3 crop.py
"""
from PIL import Image

SRC = "source.jpg"
OUT = "entry.jpg"

im = Image.open(SRC).convert("RGB")
w, h = im.size
assert (w, h) == (1025, 1534), f"unexpected source size {w}x{h}"
crop = im.crop((0, 240, w, 240 + w))
crop = crop.resize((1024, 1024), Image.LANCZOS)
crop.save(OUT, quality=92, subsampling=1, optimize=True)
print(f"{OUT}: {crop.size[0]}x{crop.size[1]}")
