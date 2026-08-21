"""
Turn a Gemini source plate into a shipping .webp.

Gemini stamps a SynthID star low and to the right (x ~0.86-0.93, y ~0.81-0.93 across
the plates used here). Cropping the bottom 21% removes it on every one. A right-edge
crop was tried on the satellite plates and rejected -- it cut the solar panel.

    python design/plates.py

Sources live in public/*.png and are gitignored; only the .webp output ships.
"""
from PIL import Image, ImageEnhance
import os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PUB = os.path.join(ROOT, "public")

BOTTOM_CROP = 0.21   # takes the SynthID star with it
WIDTH = 1400
QUALITY = 80


def night_grade(im):
    """Pull a daylight plate into the page's night register.

    Desaturates first (the golden wood is what reads as "wrong time of day"), then
    crushes the upper mids far harder than the highlights so a lit screen survives as
    the brightest thing in frame, trading red for blue on the way down.

    Tuned against exp-studio.webp, which sits beside it in the same .jmedia row.
    Mean luminance lands ~55, against 68-88 for the other dark plates and 105 ungraded.
    A gentler pass (gamma ~1.5) was tried first and barely moved it.
    """
    im = ImageEnhance.Color(im).enhance(0.48)
    lut = lambda mul, gamma: [
        min(255, int(255 * mul * (i / 255.0) ** gamma)) for i in range(256)
    ]
    r, g, b = im.split()
    out = Image.merge("RGB", (
        r.point(lut(0.44, 2.60)),
        g.point(lut(0.52, 2.50)),
        b.point(lut(0.76, 2.10)),
    ))
    return ImageEnhance.Contrast(out).enhance(1.16)


PLATES = [
    ("incruiter1.png", "exp-studio.webp", None),
    ("Incruiter2.png", "exp-call.webp",  None),   # graded once; the grade read dull, original preferred
    ("Schnell1.png",   "exp-street.webp", None),
    ("Schnell2.png",   "exp-node.webp",  None),
]


def build(src, dst, grade):
    im = Image.open(os.path.join(PUB, src)).convert("RGB")
    w, h = im.size
    im = im.crop((0, 0, w, int(h * (1 - BOTTOM_CROP))))
    if grade:
        im = grade(im)
    w, h = im.size
    im = im.resize((WIDTH, round(h * WIDTH / w)), Image.LANCZOS)
    out = os.path.join(PUB, dst)
    im.save(out, "WEBP", quality=QUALITY, method=6)
    kb = os.path.getsize(out) / 1024
    print("  %-16s -> %-18s %dx%d  %6.1f KB%s"
          % (src, dst, im.size[0], im.size[1], kb, "  (graded)" if grade else ""))


if __name__ == "__main__":
    for src, dst, grade in PLATES:
        build(src, dst, grade)
