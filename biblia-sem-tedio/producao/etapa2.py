from diagrama import *
S = R/"vol-01/etapa-2"; S.mkdir(exist_ok=True)
def marca(c, x, y, s):
    """Marca da colecao. s = largura."""
    a = s/lt("BÍBLIA", 100)*100*.62; letras(c, "BÍBLIA", x+s*.05, y+s*.30, a, s*.011, giro=0, ginga=False)
    b = s/lt("SEM TÉDIO", 100)*100*.93; c.saveState(); c.translate(x+s*.02, y); c.rotate(5)
    c.setFillGray(0); c.roundRect(-s*.01, -s*.045, s*.99, s*.225, s*.06, 0, 1); letras(c, "SEM TÉDIO", s*.025, 0, b*.97, .1, ginga=True); c.restoreState()
if __name__ == "__main__":
    monta(S/"paginas-teste.pdf", [lambda c: pagina(c, 5), lambda c: pagina(c, 10, ("titulo", "texto", "arte"), 6.3*pol), lambda c: pagina(c, 21)])
    c = canvas.Canvas("/tmp/marca.pdf", pagesize=(360, 220), initialFontName='Txt'); marca(c, 40, 50, 270); c.save()
    pymupdf.open("/tmp/marca.pdf")[0].get_pixmap(dpi=150).save("/tmp/marca.png")
    (S/"marca.pdf").write_bytes(open("/tmp/marca.pdf","rb").read())
    for i, p in enumerate(pymupdf.open(S/"paginas-teste.pdf")): p.get_pixmap(dpi=110).save(f"/tmp/pt{i}.png")
