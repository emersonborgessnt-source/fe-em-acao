"""Conferencia objetiva de um PDF de miolo: tamanho, fontes, margens e preto puro."""
import sys, pymupdf, numpy as np
d = pymupdf.open(sys.argv[1]); ruim = 0
nums = [int(x) for x in sys.argv[2].split(",")] if len(sys.argv) > 2 else range(1, len(d)+1)
for p, n in zip(d, nums):
    r = p.rect; px = p.get_pixmap(dpi=300, colorspace="gray"); a = np.frombuffer(px.samples, np.uint8).reshape(px.h, px.stride)[:, :px.w]
    ys, xs = np.where(a < 200)
    if not len(xs): print(n, "em branco"); continue
    e, dr, t, b = xs.min()/300, (px.w-1-xs.max())/300, ys.min()/300, (px.h-1-ys.max())/300
    dentro, fora = (e, dr) if n % 2 else (dr, e)
    cor = [f for f in p.get_drawings() for c in (f.get("fill"), f.get("color")) if c and (max(c)-min(c) > .001 or .001 < c[0] < .999)]
    ok = r.width == r.height == 612 and dentro >= .375 and min(fora, t, b) >= .25 and not cor and all(f[1] != "n/a" for f in p.get_fonts())
    ruim += not ok
    print(f"p{n}: {r.width/72} x {r.height/72} pol | lombada {dentro:.2f} fora {fora:.2f} topo {t:.2f} pe {b:.2f} | cinza/cor vetorial: {len(cor)} | imagens: {len(p.get_images())} | {'OK' if ok else 'REVER'}")
sys.exit(ruim)
