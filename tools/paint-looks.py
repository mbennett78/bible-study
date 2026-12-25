"""Two original painted banners: "Purple Flowers" (yellow and white wildflowers
under a deep purple evening) and
"Mountains" (mountain ridges at dusk with a lone hiker and map contour lines).
Everything is drawn here. Run: python3 tools/paint-looks.py golden|summit out.jpg"""
import sys, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1600, 900
which, out = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(5)
yy = np.arange(H)[:, None] / H
xx = np.arange(W)[None, :] / W


def col(h):
    h = h.lstrip("#"); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float)


def lerp(a, b, t):
    return a + (b - a) * t


def noise2(w, h, scale, octaves=5, seed=0):
    r = np.random.default_rng(seed)
    acc = np.zeros((h, w)); amp = 1.0; tot = 0
    for o in range(octaves):
        gw, gh = max(2, int(w / scale * 2 ** o)) + 2, max(2, int(h / scale * 2 ** o)) + 2
        g = r.random((gh, gw))
        img = Image.fromarray((g * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        acc += np.asarray(img, float) / 255 * amp; tot += amp; amp *= 0.5
    return acc / tot


def noise1(n, scale, octaves=6, seed=0):
    r = np.random.default_rng(seed)
    x = np.arange(n); acc = np.zeros(n); amp = 1; tot = 0
    for o in range(octaves):
        k = max(2, int(n / scale * 2 ** o)) + 2
        acc += np.interp(x, np.linspace(0, n - 1, k), r.random(k)) * amp; tot += amp; amp *= 0.55
    return acc / tot


def gradient(stops):
    """stops: [(y 0..1, hex)] vertical gradient."""
    ys = np.array([s[0] for s in stops]); cs = np.array([col(s[1]) for s in stops])
    y = np.arange(H) / H
    g = np.stack([np.interp(y, ys, cs[:, k]) for k in range(3)], -1)
    return np.broadcast_to(g[:, None, :], (H, W, 3)).copy()


def finish(a, warm="#fff3dc", warmth=.12, vig=.25):
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.ModeFilter(3)).filter(ImageFilter.GaussianBlur(.6))
    a = np.asarray(im, float)
    a = a * (0.95 + 0.07 * noise2(W, H, 6, 2, 61)[..., None]) * (0.97 + 0.05 * noise2(W, H, 18, 3, 62)[..., None])
    a = lerp(a, a * col(warm) / 255, warmth)
    v = np.clip(1 - (((xx - .5) / .8) ** 2 + ((yy - .5) / .85) ** 2), 0, 1) ** .35
    a = a * ((1 - vig) + vig * v[..., None])
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(out, quality=86, optimize=True, progressive=True)
    print("saved", out)


def layer(a, ridge_y, c_top, c_bot, tex_seed, bottom=H):
    tex = noise2(W, H, 120, 4, tex_seed)
    ys = np.arange(H)[:, None]
    mask = ys >= ridge_y[None, :]
    f = np.clip((ys - ridge_y[None, :]) / 260, 0, 1)
    c = lerp(col(c_top), col(c_bot), f[..., None]) * (0.93 + 0.12 * tex[..., None])
    a[mask] = c[mask]
    return a


if which == "golden":
    HZ = 560
    a = gradient([(0, "#100a2b"), (.2, "#281a63"), (.3, "#5f4a9c"), (.38, "#dcbfae"), (.46, "#fbd97a"), (.62, "#fff0c2"), (1, "#fff0c2")])
    sun = np.exp(-(((xx - .62) / .2) ** 2 + ((yy - .6) / .2) ** 2))
    a = lerp(a, col("#fff1cf"), (sun * .8)[..., None])
    disk = np.clip(1 - ((((xx - .62) * W) ** 2 + ((yy - .58) * H) ** 2) ** .5 - 70) / 6, 0, 1)
    a = lerp(a, col("#fff6e0"), (disk * .9)[..., None])
    # Soft clouds, lit pink and gold.
    cn = noise2(W, H, 480, 6, 3)
    band = .9 * np.exp(-((yy - .2) / .08) ** 2) + .7 * np.exp(-((yy - .36) / .05) ** 2)
    cl = np.clip((cn - .47) * 3, 0, 1) * band
    a = lerp(a, lerp(col("#6f569c"), col("#fff0c8"), np.clip(sun * 1.5, 0, 1)[..., None]), (cl * .7)[..., None])
    # Hills in deep purple, the far one hazier.
    a = layer(a, HZ - 40 - 70 * noise1(W, 700, 5, 11), "#3d2c7c", "#4c3a8c", 21)
    a = layer(a, HZ + 10 - 60 * noise1(W, 500, 5, 12), "#1d1249", "#261a5a", 22)
    # The meadow: soft green into a deep evening green.
    a = layer(a, HZ + 60 - 30 * noise1(W, 300, 5, 13), "#7f8a5c", "#2f3b2c", 23)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im, "RGBA")
    # Grasses.
    for i in range(900):
        x = rng.uniform(0, W); base = rng.uniform(HZ + 70, H + 20); h = rng.uniform(30, 120) * (base - HZ) / 300
        bend = rng.uniform(-18, 18)
        c = (96 + rng.integers(0, 30), 104 + rng.integers(0, 24), 84 + rng.integers(0, 20), 150)
        d.line([(x, base), (x + bend * .5, base - h * .5), (x + bend, base - h)], fill=c, width=2)
    # Wildflowers: yellow and white, a few deep purple, and a sprinkle of light purple. The near ones are bigger.
    def cosmos(x, y, r, c, center=(230, 170, 70, 255)):
        d.line([(x, y + r), (x + rng.uniform(-10, 10), y + r * 6)], fill=(70, 70, 60, 220), width=max(1, int(r / 6)))
        for k in range(8):
            t = k / 8 * 2 * math.pi + rng.uniform(-.1, .1)
            px, py = x + math.cos(t) * r * .62, y + math.sin(t) * r * .62 * .8
            d.ellipse([px - r * .42, py - r * .3, px + r * .42, py + r * .3], fill=c)
        d.ellipse([x - r * .2, y - r * .17, x + r * .2, y + r * .17], fill=center)
    yellow, white, deep, light = (255, 210, 60, 245), (255, 252, 243, 240), (50, 30, 116, 245), (196, 178, 226, 240)
    kinds = [yellow] * 8 + [white] * 8 + [deep] * 3 + [light] * 1
    centers = {yellow: (150, 88, 30, 255), white: (236, 180, 50, 255), deep: (250, 214, 96, 255), light: (250, 214, 96, 255)}
    pts = sorted([(rng.uniform(0, W), rng.uniform(HZ + 80, H + 10)) for _ in range(170)], key=lambda p: p[1])
    for x, y in pts:
        s = (y - HZ) / (H - HZ)
        c = kinds[rng.integers(0, len(kinds))]
        cosmos(x, y, 4 + s * s * 34, c, centers[c])
    finish(np.asarray(im, float), warm="#fff6e0", warmth=.08, vig=.18)

else:  # summit
    HZ = 520
    a = gradient([(0, "#141a25"), (.14, "#232c3b"), (.27, "#5b4c52"), (.36, "#d0743f"), (.44, "#f0a35c"), (1, "#f0a35c")])
    sun = np.exp(-(((xx - .38) / .25) ** 2 + ((yy - .44) / .1) ** 2))
    a = lerp(a, col("#f6b26b"), (sun * .55)[..., None])
    for _ in range(220):
        x, y = rng.integers(0, W), rng.integers(0, int(H * .2))
        a[y, x] = lerp(a[y, x], col("#f3f0e8"), rng.uniform(.3, .9) * (1 - y / (H * .2)))
    ridges = []
    shades = [("#6a6470", "#585866"), ("#474c5c", "#3d4252"), ("#30374a", "#2a3042"), ("#1c2230", "#181d29")]
    for i, (c1, c2) in enumerate(shades):
        n = noise1(W, 520 - i * 90, 7, 40 + i)
        n = np.abs(n - .5) * 2
        r = 400 + i * 90 - (200 - i * 30) * n
        ridges.append(r)
        a = layer(a, r, c1, c2, 50 + i)
        # Mist in each valley.
        m = np.exp(-((np.arange(H)[:, None] - (r.max() - 10)) / 26.0) ** 2) * noise2(W, H, 300, 3, 70 + i)
        a = lerp(a, col("#c9a78f"), (m * .22 * (1 - i / 4))[..., None])
    # Map contour lines on the middle ridge, like a trail map.
    hgt = noise2(W, H, 420, 4, 91)
    ys = np.arange(H)[:, None]
    region = (ys > ridges[2][None, :] + 4) & (ys < ridges[3][None, :] - 2)
    line = (np.mod(hgt * 34, 1) < .07) & region
    a = np.where(line[..., None], lerp(a, col("#e8a070"), .38), a)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im, "RGBA")
    # A lone hiker with a pack on the near ridge.
    r3 = ridges[3]
    hx = int(np.argmin(r3[700:1200]) + 700); hy = float(r3[hx]) + 2
    c = (16, 19, 28, 255)
    d.ellipse([hx - 7, hy - 62, hx + 7, hy - 48], fill=c)
    d.polygon([(hx - 8, hy - 46), (hx + 8, hy - 46), (hx + 7, hy - 20), (hx - 7, hy - 20)], fill=c)
    d.rounded_rectangle([hx - 20, hy - 46, hx - 6, hy - 22], 4, fill=c)
    d.line([(hx - 4, hy - 20), (hx - 10, hy)], fill=c, width=6); d.line([(hx + 4, hy - 20), (hx + 12, hy)], fill=c, width=6)
    d.line([(hx + 7, hy - 40), (hx + 22, hy - 24)], fill=c, width=4); d.line([(hx + 22, hy - 24), (hx + 26, hy + 2)], fill=c, width=2)
    # Pines in the foreground corners.
    def pine(x, base, h):
        for k in range(8):
            ty = base - h * (k / 8) * .92; tw = h * .3 * (1 - k / 8)
            d.polygon([(x - tw, ty), (x + tw, ty), (x, ty - h * .26)], fill=(13, 16, 24, 255))
    for _ in range(14):
        x = rng.uniform(-20, 300); pine(x, H + 10, rng.uniform(220, 420))
    for _ in range(10):
        x = rng.uniform(1360, W + 20); pine(x, H + 10, rng.uniform(200, 380))
    finish(np.asarray(im, float), warm="#ffe9d6", warmth=.06, vig=.3)
