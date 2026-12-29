#!/usr/bin/env python3
"""Cut the borders that run down both sides of the app out of each look's own painting.

Each border is a tall strip that repeats down the screen. It is put together from upright pieces of
the painting (a tree, a fence post, a clump of flowers), each one melting softly into the next, and
the last one into the first, so no seam shows.

Run: python3 tools/make-look-edges.py [look ...]     (needs Pillow; writes img/looks/edges/)"""
import sys
from pathlib import Path

from PIL import Image

LOOKS = Path(__file__).resolve().parent.parent / "img" / "looks"
WIDTH = 96  # three times the space beside the page on a phone, so it stays sharp
MELT = 44  # how many of the painting's own pixels two pieces share where they meet

# look: (painting, how wide each piece is, left pieces, right pieces). A piece is (left, top, bottom).
PIECES = {
    # Wisteria, peacock feathers and peonies
    "peacocks": ("peacocks.webp", 170, [(0, 20, 980)], [(1366, 190, 810), (220, 130, 420), (1215, 780, 970)]),
    # The oak and bluebonnets on the left; the fence, wildflowers and bluebonnets on the right
    "farms": (
        "country-farms.webp",
        170,
        [(0, 330, 905), (625, 830, 990), (178, 830, 1020), (800, 885, 1000)],
        [(1282, 540, 900), (1040, 765, 925), (1170, 640, 790), (625, 830, 990), (1340, 800, 960)],
    ),
    # Olive branches, lavender and white wildflowers
    "sunrise": (
        "three-crosses.webp",
        160,
        [(110, 170, 400), (20, 480, 811), (170, 420, 640)],
        [(1740, 40, 480), (1750, 600, 811), (1570, 640, 811)],
    ),
    # Tall pines, the creek and mossy rocks
    "woodland": (
        "woodland-trail.webp",
        190,
        [(215, 0, 600), (20, 400, 690), (420, 680, 900)],
        [(1230, 60, 640), (1340, 660, 880), (900, 580, 760)],
    ),
    # Climbing roses, lavender and sage
    "roses": (
        "rose-courtyard.webp",
        170,
        [(530, 120, 300), (395, 260, 620), (260, 510, 690), (60, 690, 960)],
        [(1110, 250, 650), (1290, 590, 770), (1245, 690, 960)],
    ),
    # Autumn trees and garden flowers; the steeple and its path
    "chapel": ("chapel.jpg", 160, [(700, 360, 610), (910, 620, 890), (800, 330, 610)], [(1075, 80, 880)]),
    # The cottage garden and the sea; the lighthouse
    "lighthouse": ("lighthouse.jpg", 160, [(1390, 280, 650), (1230, 640, 890), (250, 570, 780)], [(920, 110, 890)]),
    # Dark pines, the snowy peak and the canoe
    "classic4": (
        "evening-lake.jpg",
        160,
        [(1290, 180, 640), (590, 330, 520), (660, 660, 850)],
        [(1440, 180, 600), (660, 660, 850), (590, 330, 520)],
    ),
    # Pines against the dusk, and the hiker
    "summit": ("summit.jpg", 160, [(90, 220, 860), (640, 540, 700)], [(1420, 220, 860), (640, 540, 700)]),
    # Cliffs, trees and travelers
    "classic3": (
        "roberts-jerusalem-south.jpg",
        170,
        [(500, 560, 960), (820, 330, 480), (180, 540, 760)],
        [(1260, 600, 780), (1380, 780, 1000), (1190, 820, 1040)],
    ),
    # The drawn looks. Their pictures come from tools/make-look-pages.mjs. Crosses and Fish Basket
    # keep the drawn olive branches, which are in their pictures, and Nativity has its own border.
    "easter": ("pages/easter.png", 240, [(70, 730, 1000), (360, 440, 700)], [(1910, 730, 1000), (360, 440, 700)]),
    "fall": (
        "pages/fall.png",
        220,
        [(0, 340, 750), (1270, 530, 750)],
        [(465, 140, 600), (1010, 570, 750), (1770, 610, 750)],
    ),
    "christmas": (
        "pages/christmas.png",
        220,
        [(970, 0, 330), (0, 830, 1015), (1510, 0, 190)],
        [(1510, 0, 190), (1660, 740, 910), (0, 830, 1015)],
    ),
    "masculine": (
        "pages/masculine.png",
        300,
        [(370, 420, 670), (780, 420, 650), (560, 740, 950)],
        [(1400, 620, 790), (1670, 640, 910), (60, 750, 950)],
    ),
    "animated": (
        "pages/animated.png",
        300,
        [(370, 420, 670), (780, 420, 650), (560, 740, 950)],
        [(1400, 620, 790), (1670, 640, 910), (60, 750, 950)],
    ),
}


def strip(painting, wide, pieces):
    """Stack the pieces, melting each into the one above, then the last into the first."""
    tall = sum(bottom - top - MELT for _, top, bottom in pieces)
    out = Image.new("RGB", (wide, tall + MELT))
    fade = Image.linear_gradient("L").resize((wide, MELT))
    y = 0
    for i, (left, top, bottom) in enumerate(pieces):
        piece = painting.crop((left, top, left + wide, bottom))
        mask = Image.new("L", piece.size, 255)
        if i:
            mask.paste(fade, (0, 0))
        out.paste(piece, (0, y), mask)
        y += bottom - top - MELT
    end = out.crop((0, tall, wide, tall + MELT))
    out.paste(Image.composite(out.crop((0, 0, wide, MELT)), end, fade), (0, 0))
    out = out.crop((0, 0, wide, tall))
    return out.resize((WIDTH, round(tall * WIDTH / wide)), Image.LANCZOS)


for look in sys.argv[1:] or PIECES:
    name, wide, left, right = PIECES[look]
    painting = Image.open(LOOKS / name).convert("RGB")
    (LOOKS / "edges").mkdir(exist_ok=True)
    for side, pieces in (("left", left), ("right", right)):
        strip(painting, wide, pieces).save(LOOKS / "edges" / f"{look}-{side}.webp", quality=80, method=6)

# The photographs of the drawn looks, small enough for the app.
for photo in (LOOKS / "pages").glob("*.png"):
    picture = Image.open(photo).convert("RGB")
    picture.resize((1200, round(picture.height * 1200 / picture.width)), Image.LANCZOS).save(
        photo.with_suffix(".webp"), quality=80, method=6
    )
