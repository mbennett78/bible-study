"""Cuts Melissa's Nativity artwork (img/nativity.webp, Dec 25, 2026) into the layers the app uses.

The artwork itself is never redrawn. A phone is tall and the artwork is very wide, so the pieces
are only moved closer together: the empty desert between the caravan and the inn is folded away,
and the big star is lifted off the sky so it can sparkle.

  python3 tools/paint-nativity.py path/to/artwork.png

  img/nativity.webp         the whole artwork (wide screens)
  img/nativity-near.webp    caravan, inn and stable close together, with the sky and star above (phones)
  img/nativity-land.webp    the land from the whole artwork, its sky faded out (welcome card, wide)
  img/nativity-land-near.webp  the same, close together (welcome card, phones and iPad)
  img/nativity-star.webp    the star alone, see-through around it
"""
import sys
import numpy as np
from PIL import Image

art = Image.open(sys.argv[1]).convert("RGB")
W, H = art.size
A = np.asarray(art)


def save(px, name, q=88):
    Image.fromarray(px).save(f"img/{name}.webp", quality=q, method=6)


def ramp(n):
    t = np.linspace(0, 1, n, dtype=np.float32)
    return t * t * (3 - 2 * t)


# The star, lifted off the dark sky: how much brighter than the sky each dot is becomes how solid it is.
x0, x1, y0, y1 = 1307, 1647, 4, 384
s = A[y0:y1, x0:x1].astype(np.float32)
sky = np.repeat(np.median(s[:, :12], axis=1, keepdims=True), x1 - x0, axis=1)  # the plain sky beside it
a = np.clip(((s - sky - 3) / (255 - sky)).max(axis=2, keepdims=True), 0, 1)
yy, xx = np.mgrid[0:y1 - y0, 0:x1 - x0]
edge = np.clip((1 - np.hypot((xx - 170) / 165, (yy - 190) / 188)) * 9, 0, 1)[..., None]  # round, so no neighbor stars come along
c = np.clip((s - sky * (1 - a)) / np.maximum(a, 1e-3), 0, 255)
save(np.dstack([c, a * edge * 255]).astype(np.uint8), "nativity-star", 90)

# The two halves, brought together. Both sand hills meet at the same height, blended over a stretch of plain sand.
L0, L1, R0, R1, blend, dy = 236, 580, 1200, 1859, 100, 12
left = np.roll(A, -dy, axis=0)[:, L0:L1].astype(np.float32)
left[-dy:] = left[-dy - 1]
right = A[:, R0:R1].astype(np.float32)
t = ramp(blend)[None, :, None]
near = np.concatenate([left[:, :-blend], left[:, -blend:] * (1 - t) + right[:, :blend] * t, right[:, blend:]], axis=1).astype(np.uint8)
print("near", near.shape, "stable x", 1435 - R0 + (L1 - L0 - blend), "star x", 1477 - R0 + (L1 - L0 - blend))
save(near, "nativity-near")


def land(px, name):
    top = 470
    p = px[top:]
    al = np.full(p.shape[:2], 255, np.float32)
    al[:120] = ramp(120)[:, None] * 255
    save(np.dstack([p, al.astype(np.uint8)]), name)


land(near, "nativity-land-near")
land(A, "nativity-land")
save(A, "nativity")
