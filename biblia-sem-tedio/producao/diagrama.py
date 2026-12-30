"""Motor de diagramacao: 8,5 x 8,5 pol, sem sangria, texto vivo com fontes embutidas e arte vetorial."""
import sys, pathlib, io
R = pathlib.Path(__file__).resolve().parent.parent; sys.path[:0] = [str(R/"vol-01")]; sys.dont_write_bytecode = True
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont, OverlapMode
from fontTools.pens.basePen import BasePen
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as RL
import pymupdf
from roteiro import P
pol = 72; LADO = 8.5*pol; DENTRO = .625*pol; FORA = .5*pol
F = R/"fontes"; tmp = pathlib.Path("/tmp")
def estatica(nome, eixo, sai):
    if not (tmp/sai).exists(): instantiateVariableFont(TTFont(F/nome), eixo, overlap=OverlapMode.REMOVE).save(tmp/sai)
    return tmp/sai
FB = estatica("Fredoka.ttf", dict(wght=700, wdth=100), "FredokaBu.ttf"); FM = estatica("Fredoka.ttf", dict(wght=500, wdth=100), "FredokaMu.ttf")
for n, p in [("Tit", FB), ("TitM", FM), ("Txt", F/"Andika-Regular.ttf"), ("TxtB", F/"Andika-Bold.ttf")]: pdfmetrics.registerFont(RL(n, str(p)))
_f = TTFont(FB); _g = _f.getGlyphSet(); _c = _f.getBestCmap(); UPM = _f["head"].unitsPerEm
class Cam(BasePen):
    def __init__(s, gs, p): super().__init__(gs); s.p = p
    def _moveTo(s, a): s.p.moveTo(*a)
    def _lineTo(s, a): s.p.lineTo(*a)
    def _curveToOne(s, a, b, c): s.p.curveTo(*a, *b, *c)
    def _closePath(s): s.p.close()
larg = lambda t, tam: sum(_g[_c[ord(ch)]].width for ch in t)*tam/UPM
def letras(c, t, x, y, tam, traco=2.4, ginga=True, fundo=1, giro=0, cor=0):
    """Titulo de contorno: cada letra e uma area para pintar."""
    c.saveState(); c.translate(x, y); c.rotate(giro); dx = 0; esp = tam*.035
    itens = []
    for i, ch in enumerate(t):
        g = _g[_c[ord(ch)]]; w = g.width*tam/UPM
        r, dy = ((-3.2, 0, 2.6, -1.4)[i % 4], (0, tam*.05, -.01*tam, tam*.03)[i % 4]) if ginga else (0, 0)
        itens.append((g, dx, w, r, dy)); dx += w + esp
    for passo in (0, 1):
        for g, px, w, r, dy in itens:
            c.saveState(); c.translate(px+w/2, dy); c.rotate(r); c.scale(tam/UPM, tam/UPM); c.translate(-g.width/2, 0)
            p = c.beginPath(); g.draw(Cam(_g, p)); c.setLineJoin(1)
            if passo == 0: c.setStrokeGray(cor); c.setLineWidth(2*traco*UPM/tam); c.drawPath(p, 1, 0)
            else: c.setFillGray(fundo); c.drawPath(p, 0, 1)
            c.restoreState()
    c.restoreState()
lt = lambda t, tam: larg(t, tam) + tam*.035*(len(t)-1)
def quebra(t, fonte, tam, w, _fixo=0):
    ls, a = [], ""
    for pal in t.split():
        n = (a+" "+pal).strip()
        if pdfmetrics.stringWidth(n, fonte, tam) <= w: a = n
        else: ls.append(a); a = pal
    ls.append(a)
    if len(ls) > 1 and not _fixo:                     # linhas equilibradas: menor largura com o mesmo numero de linhas
        k = w
        while k > w*.4 and len(quebra(t, fonte, tam, k-6, 1)) == len(ls): k -= 6
        return quebra(t, fonte, tam, k, 1)
    return ls
def titulo(c, t, x, w, topo, maxi=38):
    """Uma ou duas linhas, a maior que couber. Devolve o y onde o titulo termina."""
    um = min(maxi, maxi*w/(lt(t, maxi)+6)); ls = [t]
    if um < 27:
        ps = t.split(); k = min(range(1, len(ps)), key=lambda k: max(lt(" ".join(ps[:k]), 30), lt(" ".join(ps[k:]), 30)))
        ls = [" ".join(ps[:k]), " ".join(ps[k:])]; um = min(maxi, min(maxi*w/(lt(l, maxi)+6) for l in ls))
    y = topo
    for l in ls: y -= um*.86; letras(c, l, x+(w-lt(l, um))/2, y, um); y -= um*.22
    return y
def lapis(c, x, y, s):
    c.saveState(); c.translate(x, y); c.rotate(38); c.setLineWidth(1.6); c.setLineJoin(1); c.setLineCap(1)
    p = c.beginPath(); p.moveTo(0, 0); p.lineTo(s*.32, s*.17); p.lineTo(s, s*.17); p.lineTo(s, -s*.17); p.lineTo(s*.32, -s*.17); p.close(); c.drawPath(p)
    c.line(s*.32, s*.17, s*.32, -s*.17); c.line(s*.84, s*.17, s*.84, -s*.17); c.restoreState()
def missao(c, x, y, w, t):
    """Faixa da missao, apoiada em y. Uma linha quando cabe. Devolve a altura usada."""
    rot = "Missão de colorir:"; r = pdfmetrics.stringWidth(rot, "TitM", 13)+6; W = pdfmetrics.stringWidth(t, "Txt", 13)
    c.setLineWidth(2); c.setFillGray(0); uma = 46+r+W+12 <= w; ls = [t] if uma else quebra(t, "Txt", 13, w-60)
    h = 31 if uma else 27+16*len(ls); c.roundRect(x+1, y+1, w-2, h-2, 14); lapis(c, x+14, y+h/2-8, 24)
    c.setFont("TitM", 13); c.drawString(x+44, y+h-20.5, rot); c.setFont("Txt", 13)
    if uma: c.drawString(x+44+r, y+h-20.5, t)
    else:
        for i, l in enumerate(ls): c.drawString(x+44, y+h-37-16*i, l)
    return h
def forte(b): return b.startswith("E Deus viu") or "“Haja luz!”" in b
def pagina(c, n, ordem=("titulo", "arte", "texto"), arte_w=None, corpo=(17, 15)):
    """Compoe a pagina n. Devolve [(pdf da arte, retangulo)] para encaixe vetorial."""
    p = P[n-1]; x = DENTRO if n % 2 else FORA; w = LADO-DENTRO-FORA; topo = LADO-FORA; base = FORA
    a = R/f"vol-01/arte/final/p{n:02}.pdf"; ar = pymupdf.open(a)[0].rect; aw = min(arte_w or w, w)
    if p["tipo"] == "pint":
        ah = w*ar.height/ar.width; ah, aw = (ah, w); y = base+(topo-base-ah)/2
        return [(a, (x, y, aw, ah))]
    c.setFont("TitM", 10)
    (c.drawRightString if n % 2 else c.drawString)(LADO-FORA if n % 2 else FORA, base-1, str(n))
    if p["ref"]:
        c.setFont("Txt", 9); (c.drawString if n % 2 else c.drawRightString)(x if n % 2 else x+w, base-1, p["ref"])
    base += 14; base += missao(c, x, base, w, p["missao"]) + 8 if p["missao"] else 0
    y = titulo(c, p["titulo"], x, w, topo) - 6
    while True:                                       # a arte cede antes de o texto ficar pequeno
        ah = aw*ar.height/ar.width; livre = y-base-ah; ok = False
        for tam in [k/2 for k in range(corpo[0]*2, corpo[1]*2-1, -1)]:
            bl = [quebra(b, "TxtB" if forte(b) else "Txt", tam, w-8) for b in p["texto"].split("\n\n")]
            ent, par = tam*1.28, tam*.32; ht = sum(len(b) for b in bl)*ent+par*(len(bl)-1)
            if ht+16 <= livre: ok = True; break
        if ok: break
        aw -= 4
        if aw < w*.6: raise SystemExit(f"p{n}: texto nao cabe")
    folga = (livre-ht)/2
    if ordem[1] == "arte": ay = y-ah-folga*.1; ty = ay-folga*.7
    else: ty = y-folga*.2; ay = base+folga*.1
    c.setFillGray(0); yy = ty-tam*.95; c.setFont("Txt", tam)
    for b, orig in zip(bl, p["texto"].split("\n\n")):
        c.setFont("TxtB" if forte(orig) else "Txt", tam)
        for l in b: c.drawCentredString(x+w/2, yy, l); yy -= ent
        yy -= par
    print(f"p{n}: corpo {tam} pt, arte {aw/pol:.2f} pol, folga {livre-ht:.0f} pt")
    return [(a, (x+(w-aw)/2, ay, aw, ah))]
def monta(saida, paginas):
    """paginas: lista de funcoes(c) -> encaixes de arte. Texto e arte ficam vetoriais."""
    b = io.BytesIO(); c = canvas.Canvas(b, pagesize=(LADO, LADO), initialFontName='Txt'); enc = []
    c.setTitle("Deus criou tudo!"); c.setSubject("Bíblia Sem Tédio, volume 01")
    for f in paginas: enc.append(f(c) or []); c.showPage()
    c.save(); d = pymupdf.open("pdf", b.getvalue())
    for pg, es in zip(d, enc):
        for a, (x, y, w, h) in es: pg.show_pdf_page(pymupdf.Rect(x, LADO-y-h, x+w, LADO-y), pymupdf.open(a), 0)
    d.save(saida, garbage=4, deflate=True)
