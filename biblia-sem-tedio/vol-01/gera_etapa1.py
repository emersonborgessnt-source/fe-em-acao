"""Gera etapa-1.html a partir de roteiro.py"""
import html
from roteiro import P
e = html.escape
NOME = dict(abre="Abertura", hist="História", ativ="Atividades", pint="Pintura")
def mini(p):
    if p["tipo"] == "verso": return f'<div class="pg verso"><b>{p["n"]}</b><i>verso em branco</i></div>'
    a = p["arte"]
    t = '<s></s><s></s><s></s>'
    corpo = {"topo": f'<u></u>{t}', "moldura": f'<u class="full"><em>{t}</em></u>', "diagonal": f'<u class="diag"></u>{t}',
             "cheia": '<u class="full"></u>', "texto": t+t, "grade": '<q></q>'*6}[a]
    return f'<a class="pg {p["tipo"]} {a}" href="#p{p["n"]}"><b>{p["n"]}</b>{corpo}</a>'
sp = [(None, P[0])] + [(P[i], P[i+1]) for i in range(1, 31, 2)] + [(P[31], None)]
mapa = "".join('<div class="sp">' + "".join(mini(x) if x else '<div class="nada"></div>' for x in s) + "</div>" for s in sp)
def ficha(p):
    txt = "".join(f"<p>{e(b).replace(chr(10), '<br>')}</p>" for b in p["texto"].split("\n\n") if b)
    if p["missao"]: txt += f'<p class="mis"><b>Missão de colorir</b><br>{e(p["missao"])}</p>'
    if p["ref"]: txt += f'<p class="ref">{e(p["ref"])}</p>'
    arte = ""
    if p["cena"]:
        arte = f'<div class="arte"><h4>{e(p["cena"])}</h4><p>{e(p["comp"])}</p><p><b>Elementos:</b> {e(p["elem"])}.</p>'
        if p["evitar"]: arte += f'<p><b>Fica de fora:</b> {e(p["evitar"])}.</p>'
        arte += "</div>"
    m = "".join(f'<li><del>{e(a)}</del><ins>{e(b)}</ins><span>{e(c)}</span></li>' for a, b, c in p["mud"])
    m = f'<ul class="mud">{m}</ul>' if m else ""
    return f'<article id="p{p["n"]}"><h3><b>{p["n"]}</b>{e(p["titulo"])}</h3><div class="duo"><div class="txt">{txt}</div><div>{arte}{m}</div></div></article>'
fichas = "".join(ficha(p) for p in P if p["tipo"] in ("abre", "hist", "ativ"))
pint = "".join(f'<article class="cor" id="p{p["n"]}"><h3><b>{p["n"]}</b>{e(p["cena"])}</h3><p>{e(p["comp"])}</p><p><b>Elementos:</b> {e(p["elem"])}.</p><p><b>Para não repetir.</b> {e(p["dif"])}.</p></article>' for p in P if p["tipo"] == "pint")
K = "https://kdp.amazon.com/en_US/help/topic/"
T = [("Formato", "8,5 × 8,5 pol (21,59 cm)", "Seu 21,6 cm é este formato. Aceita de 24 a 590 páginas em preto sobre papel branco.", "G201857950"),
     ("Sangria do miolo", "Sem sangria", "Nenhum desenho encosta na borda, então nada corre risco de ser cortado. O PDF sai com 8,5 × 8,5 pol exatas.", "GVBQ3CMEQW3W2VL6"),
     ("Margens", "1,6 cm na lombada, 1,27 cm nas demais", "O mínimo do KDP é 0,95 cm na lombada e 0,64 cm nas demais. Demos folga para a mão da criança.", "GVBQ3CMEQW3W2VL6"),
     ("Traço", "2 a 5 pontos", "O mínimo do KDP é 0,75 ponto. O livro pede traço bem mais grosso.", "G201857950"),
     ("Resolução", "600 DPI", "O mínimo é 300 DPI. O KDP recomenda não passar de 600.", "G201857950"),
     ("Corpo de texto", "15 a 17 pontos", "O mínimo é 7 pontos, usado só como limite.", "G201857950"),
     ("Capa aberta", "44,00 × 22,23 cm", "Contracapa, lombada e capa, com 3,2 mm de sangria em volta.", "G201953020"),
     ("Lombada", "1,8 mm, sem texto", "32 páginas × 0,0572 mm. Texto na lombada só é aceito a partir de cerca de 79 páginas.", "G201953020")]
tec = "".join(f'<tr><td><b>{a}</b></td><td>{b}</td><td>{c} <a href="{K}{u}">Fonte</a></td></tr>' for a, b, c, u in T)
H = f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Deus criou tudo: etapa 1</title>
<meta name="claude:search" content="Plano editorial de um livro infantil cristão de colorir com 32 páginas. Mostra o espelho do livro em miniaturas clicáveis, o roteiro página a página, os ajustes propostos no texto, a descrição de cada ilustração e as especificações de impressão. Também chamado de flatplan ou boneco do livro.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet"><style>
:root{{color-scheme:light dark;--bg:light-dark(#fff,#15163a);--ink:light-dark(#1b1c48,#f3f2ff);--sol:#ffc928;--mar:light-dark(#2456d6,#8fb0ff);--fogo:light-dark(#d13a1c,#ff9478);--tela:light-dark(#e3edff,#22265c);--fio:light-dark(#c9d3ee,#3d4280)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}html{{scroll-padding-top:16px}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Nunito,sans-serif;overflow-x:clip}}
section,header{{padding:clamp(28px,4vw,60px) max(5vw,16px)}}section>*,header>*{{max-width:1160px;margin-inline:auto}}
h1,h2,h3,h4{{font-family:Fredoka,sans-serif;font-weight:600;line-height:1.1;margin:0}}h1{{font-size:clamp(34px,5vw,52px);text-wrap:balance}}h2{{font-size:clamp(26px,3.4vw,36px);margin-bottom:12px}}h3{{font-size:21px}}h4{{font-size:18px}}
p{{margin:0 0 10px}}a{{color:var(--mar)}}.lead{{font-size:18px;max-width:68ch;margin:12px auto 24px;margin-left:max(0px,calc((100% - 1160px)/2))}}
header{{background:var(--sol);color:#1b1c48}}
.mapa{{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:18px 16px}}
.sp{{display:grid;grid-template-columns:1fr 1fr}}
.pg{{position:relative;aspect-ratio:1;background:#fff;border:1.5px solid #1b1c48;padding:18% 9% 8%;display:flex;flex-direction:column;gap:5%;text-decoration:none;color:#1b1c48}}
.sp>:nth-child(2){{border-left-width:.5px}}.pg b{{position:absolute;top:1px;left:4px;font:600 13px/1.2 Fredoka,sans-serif}}
a.pg:hover,a.pg:focus-visible{{outline:3px solid #d13a1c;z-index:1}}
.pg s{{display:block;height:3px;background:#1b1c48;opacity:.55;flex:none}}.pg s:last-child{{width:60%}}
.pg u{{display:block;flex:1;background:#2456d6}}.ativ u,.ativ q{{background:#d13a1c}}.pint u{{background:#ffc928;border:1.5px solid #1b1c48}}.abre u{{background:#1b1c48}}
u.full em{{display:flex;flex-direction:column;justify-content:center;gap:5px;background:#fff;margin:22% 16%;height:56%;padding:0 10%}}.diag{{clip-path:polygon(0 0,100% 0,100% 45%,0 100%)}}
.grade{{display:grid;grid-template-columns:repeat(3,1fr)}}q{{quotes:none;border-radius:50%;aspect-ratio:1}}
.verso{{background:#fff6d6;border-style:dashed}}.verso i{{font:13px/1.1 Nunito,sans-serif;margin:auto;text-align:center}}
.key{{display:flex;flex-wrap:wrap;gap:6px 20px;margin-top:20px;font-weight:700}}.key span::before{{content:"";display:inline-block;width:14px;height:14px;margin-right:7px;vertical-align:-2px;border:1.5px solid #1b1c48;background:var(--c)}}
.dec{{background:var(--tela)}}ol.d{{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px}}ol.d h3{{margin-bottom:8px}}
article{{border-top:2px solid var(--ink);padding:20px 0 30px}}article h3{{display:flex;gap:12px;align-items:baseline;margin-bottom:14px}}article h3 b{{color:var(--fogo);font-size:28px}}
.duo{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:20px 44px}}.txt{{font-size:17px}}.mis{{background:var(--sol);color:#1b1c48;padding:10px 14px;border-radius:14px}}.ref{{font-size:14px}}
.arte{{background:var(--tela);padding:16px 18px;border-radius:14px}}.arte h4{{margin-bottom:8px}}.arte p:last-child{{margin:0}}
.mud{{list-style:none;padding:0;margin:16px 0 0}}.mud li{{margin-bottom:14px}}.mud>li>*{{display:block}}del{{opacity:.75}}ins{{text-decoration:none;font-weight:800;color:var(--fogo)}}.mud span{{font-size:15px}}
.cores{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:0 40px}}
table{{border-collapse:collapse;width:100%}}td,th{{text-align:left;vertical-align:top;padding:10px 14px 10px 0;border-bottom:1px solid var(--fio)}}
@media(max-width:600px){{thead{{display:none}}tr{{display:block;padding:10px 0;border-bottom:1px solid var(--fio)}}td{{display:block;border:0;padding:2px 0}}}}
</style></head><body>
<header><h1>O roteiro funciona, com 32 páginas e alguns ajustes</h1>
<p class="lead">A história segue Gênesis e a sequência cabe no formato. Encontrei três erros que chegariam à gráfica: estrelas desenhadas no primeiro dia, insetos no terceiro e uma atividade de ordenar que já vinha respondida. Abaixo, o livro aberto, dupla por dupla. Toque numa página para ver texto e desenho.</p>
<div class="mapa">{mapa}</div>
<div class="key"><span style="--c:#1b1c48">Abertura</span><span style="--c:#2456d6">História</span><span style="--c:#d13a1c">Atividades</span><span style="--c:#ffc928">Página de pintar</span><span style="--c:#fff6d6">Verso em branco</span></div></header>
<section class="dec"><h2>O que preciso de você para seguir</h2><ol class="d">
<li><h3>Aprovar os textos</h3><p>Os ajustes aparecem em cada página, com o original riscado e o motivo. O que você não quiser volta ao texto do briefing.</p></li>
<li><h3>Escolher como desenhar</h3><p><b>Recomendo:</b> gerar as cenas com a IA de imagem do Figma e depois limpar e vetorizar o traço. Fica mais orgânico e fofo, mas consome créditos da sua conta. Ela aparece como plano de estudante, então confirme antes se os termos permitem uso comercial.</p><p><b>Alternativa:</b> desenho vetorial feito por código. Não gasta créditos, mas fica mais simples e geométrico.</p></li>
<li><h3>Definir onde vender</h3><p>O KDP não distribui livro impresso na Amazon.com.br, segundo a <a href="{K}G201834280">página de direitos de distribuição</a>. Ele venderia na Amazon.com e em outras lojas.</p><p><b>Recomendo:</b> KDP para brasileiros no exterior e gráfica nacional para vender no Brasil, com o mesmo miolo e uma segunda versão de capa.</p></li></ol></section>
<section><h2>Texto e desenho, página a página</h2><p class="lead">O texto já está com os ajustes. Riscado é o que veio no briefing, em destaque é o que proponho. Três trechos tiveram só retoque de fluidez: “Ele ia criar” na página 4, “ver tudo aquilo” na página 6 e “Escreva de 1 a 7” na página 14.</p>{fichas}</section>
<section class="dec"><h2>Oito páginas de pintar, oito ideias diferentes</h2><p class="lead">Os temas do briefing se pareciam com cenas da história. Cada página ganhou um conceito próprio. Os temas 17 a 24 ocupam as páginas ímpares de 17 a 31, sempre com o verso em branco.</p><div class="cores">{pint}</div></section>
<section><h2>Medidas de impressão</h2><p class="lead">Dados das páginas oficiais do KDP, lidos por meio de busca, porque o site está bloqueado nesta sessão. Vou conferir de novo na fonte e na calculadora de capa antes de fechar os arquivos.</p>
<table><thead><tr><th>Item</th><th>Neste livro</th><th>Regra e motivo</th></tr></thead><tbody>{tec}</tbody></table></section>
<section class="dec"><h2>Pontos de atenção</h2><ul>
<li><b>Declarar uso de IA.</b> O KDP exige informar, no cadastro, imagens de capa e miolo geradas por IA. <a href="{K}G200672390">Diretrizes de conteúdo</a>.</li>
<li><b>Distribuição expandida.</b> Este formato em preto e papel branco não é elegível, e livros de colorir podem ser recusados. <a href="{K}GQTT4W3T5AYK7L45">Fonte</a>.</li>
<li><b>Página 10.</b> É a mais cheia: 75 palavras e o maior elenco. Por isso o texto fica numa clareira no meio da cena.</li>
<li><b>Nome da coleção.</b> Uma busca simples não achou outro produto chamado “Bíblia Sem Tédio”. Isso não substitui a consulta de marca no INPI.</li>
<li><b>Créditos.</b> Até a etapa 4 preciso do nome do autor, do titular dos direitos e da decisão sobre ISBN.</li></ul></section>
<section><h2>Próxima etapa: três desenhos que testam o mais difícil</h2><div class="cores">
<article><h3><b>5</b>O primeiro clarão</h3><p>Mostrar escuridão sem pintar de preto, e representar a ação de Deus só pela luz.</p></article>
<article><h3><b>10</b>Todo mundo chegou</h3><p>Personagens, animais e muito texto na mesma página.</p></article>
<article><h3><b>21</b>A cidade do fundo do mar</h3><p>Página inteira de pintar, com o nível de detalhe certo para 4 e para 10 anos.</p></article></div>
<p>Junto vão a tipografia, o guia de traço, a página 5 diagramada e o prompt completo de cada desenho. Os demais prompts vêm depois que o estilo for aprovado.</p></section>
</body></html>"""
open("etapa-1.html", "w").write(H)
