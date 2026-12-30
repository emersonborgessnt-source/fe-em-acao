"""Original gerado -> retoques -> traco preto puro -> SVG vetorial + PNG 1 bit 600 DPI + PDF para a diagramacao."""
import subprocess, sys, pathlib
import numpy as np, cv2
from PIL import Image
V = pathlib.Path(__file__).resolve().parent.parent / "vol-01/arte"
ESC = 4            # ampliacao antes do tracado
def carrega(n):
    i = Image.open(V/f"original/{n}.png").convert("RGBA"); b = Image.new("RGBA", i.size, "white"); b.alpha_composite(i)
    g = np.array(b.convert("L"))
    return cv2.resize(g, None, fx=ESC, fy=ESC, interpolation=cv2.INTER_LANCZOS4)
P = lambda x, y: (int(round(x*ESC)), int(round(y*ESC)))
def p05(g):
    for a, b, c, d in [(838, 28, 894, 84), (718, 28, 776, 92), (34, 32, 74, 70)]:   # brilhos que a janela cortaria
        g[P(0, b)[1]:P(0, d)[1], P(a, 0)[0]:P(c, 0)[0]] = 255
    g = g[P(0, 42)[1]:P(0, 806)[1]]                     # recorte da janela
    h, w = g.shape; m = 4*ESC; r = 46*ESC; t = 6*ESC
    masc = np.zeros_like(g)
    cv2.rectangle(masc, (m+r, m), (w-m-r, h-m), 255, -1); cv2.rectangle(masc, (m, m+r), (w-m, h-m-r), 255, -1)
    for c in [(m+r, m+r), (w-m-r, m+r), (m+r, h-m-r), (w-m-r, h-m-r)]: cv2.circle(masc, c, r, 255, -1)
    dentro = cv2.erode(masc, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (t, t)))
    g = np.where(masc == 0, 255, g); return np.where((masc > 0) & (dentro == 0), 0, g).astype(np.uint8)
def p10(g):
    a, b = P(805.5, 666), P(815, 698); g[a[1]:b[1], a[0]:b[0]] = 255   # mancha fora do pescoco da girafa
    olho = [(300, 95), (354, 95), (364, 126), (318, 154), (298, 152)]  # olho distante embolado nas rugas da tromba
    cv2.fillPoly(g, [np.array([P(140+x/3, 540+y/3) for x, y in olho])], 255)
    g[:P(0, 370)[1]] = 255                                             # cantos espelhados do topo saem
    return g
def p21(g):
    # remove a nona "mao" e refaz a alca da caneca (o polvo fica com oito tentaculos)
    pol = np.array([P(300, 694), P(327, 694), P(331, 703), P(343, 703), P(344, 752), P(338, 759), P(300, 760)])
    cv2.fillPoly(g, [pol], 255)
    cv2.ellipse(g, P(332, 724), (17*ESC, 17*ESC), 0, 97, 262, 0, int(4*ESC), cv2.LINE_AA)
    cv2.ellipse(g, P(333, 724), (8*ESC, 9*ESC), 0, 100, 258, 0, int(3*ESC), cv2.LINE_AA)
    borda = np.array([P(329.5, 698), P(331, 712), P(333, 728), P(335.5, 741), P(339, 749), P(345, 755)])
    cv2.polylines(g, [borda], False, 0, int(4*ESC), cv2.LINE_AA)
    mac = [(45, 160), (135, 160), (116, 192), (94, 240), (78, 290), (74, 345), (45, 345)]        # macaneta atras da garra
    cv2.fillPoly(g, [np.array([P(510+x/8, 570+y/8) for x, y in mac])], 255)
    for x, y in [(574, 611), (610, 609)]:        # olhos maiores, com pupila visivel depois de engrossar o traco
        cv2.circle(g, P(x, y), 13*ESC, 255, -1); cv2.circle(g, P(x, y), 12*ESC, 0, 4*ESC, cv2.LINE_AA)
        cv2.ellipse(g, P(x, y+1.5), (3*ESC, 4*ESC), 0, 0, 360, 0, -1, cv2.LINE_AA)
    return g
EXTRA = dict(p05=3)  # engrossa originais de traco fino
RET = dict(p05=p05, p10=p10, p21=p21)
def processa(n, larg_pol):
    g = carrega(n); g = RET.get(n, lambda x: x)(g)
    b = (cv2.GaussianBlur(g, (0, 0), 0.55*ESC) < 150).astype(np.uint8)
    b = cv2.dilate(b, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (EXTRA.get(n, 1)*ESC+1,)*2))
    k, lab, st, _ = cv2.connectedComponentsWithStats(b, connectivity=8)     # poeira
    for i in range(1, k):
        if st[i, 4] < 26*ESC*ESC: b[lab == i] = 0
    k, lab, st, _ = cv2.connectedComponentsWithStats(1-b, connectivity=4)   # frestas impossiveis de pintar
    for i in range(1, k):
        if st[i, 4] < 7*ESC*ESC: b[lab == i] = 1
    ys, xs = np.where(b); f = 2*ESC
    b = b[max(0, ys.min()-f):ys.max()+f, max(0, xs.min()-f):xs.max()+f]
    d = cv2.distanceTransform(b, cv2.DIST_L2, 5); sk = (d == cv2.dilate(d, np.ones((3, 3)))) & (d > 0)
    ptpx = larg_pol*72/b.shape[1]; e = 2*d[sk]*ptpx
    maxpreto = 2*d.max()*ptpx
    pbm = f"/tmp/{n}.pbm"; Image.fromarray(((1-b)*255).astype(np.uint8)).convert("1").save(pbm)
    F = V/"final"
    subprocess.run(["potrace", pbm, "-s", "-a", "1.2", "-O", "0.4", "-t", "8", "-W", f"{larg_pol}", "-o", F/f"{n}.svg"], check=True)
    subprocess.run(["potrace", pbm, "-b", "pdf", "-a", "1.2", "-O", "0.4", "-t", "8", "-W", f"{larg_pol}", "-H", f"{larg_pol*b.shape[0]/b.shape[1]}", "-o", F/f"{n}.pdf"], check=True)
    subprocess.run(["pdftoppm", "-r", "600", "-mono", "-singlefile", "-cropbox", F/f"{n}.pdf", f"/tmp/{n}"], check=True)
    Image.open(f"/tmp/{n}.pbm").convert("1").save(F/f"{n}.png", dpi=(600, 600), optimize=True)
    im = Image.open(F/f"{n}.png")
    print(n, f"{im.size}px modo {im.mode} | traco p5/p50/p95: {np.percentile(e,5):.2f}/{np.percentile(e,50):.2f}/{np.percentile(e,95):.2f} pt | maior preto {maxpreto:.1f} pt | tinta {b.mean():.1%}")
if __name__ == "__main__":
    for a in sys.argv[1:]: n, w = a.split("="); processa(n, float(w))
