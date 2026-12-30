"""Roteiro validado do volume 01. Fonte unica de texto: a diagramacao le deste arquivo."""
BOM = "E Deus viu que era bom!"
P = []
def pg(n, tipo, titulo, texto="", cena="", comp="", elem="", evitar="", missao="", ref="", mud=(), arte="topo"):
    P.append(dict(n=n, tipo=tipo, titulo=titulo, texto=texto.strip(), cena=cena, comp=comp, elem=elem,
                  evitar=evitar, missao=missao, ref=ref, mud=[list(m) for m in mud], arte=arte))

pg(1, "abre", "DEUS CRIOU TUDO!", "Uma aventura em sete dias!\n\nBÍBLIA SEM TÉDIO\nLeia, ria e pinte!",
   "O mundo inteiro numa janela", "Título no centro, em letras desenhadas. A criação forma uma coroa ao redor dele.",
   "Sol, lua, nuvens, folhas, flores, peixe saltando, passarinho pousado perto do título", "Repetir a arte da capa colorida",
   arte="moldura", mud=[("Página 1 = capa", "Página 1 = folha de rosto em preto e branco",
   "No KDP a capa é um arquivo separado e não conta nas 32 páginas. A página 1 vira a abertura do miolo.")])
pg(2, "abre", "Créditos e cantinho dos adultos", "Autoria, direitos autorais e créditos: aguardando seus dados.\n\nPara colorir: lápis de cor e giz de cera funcionam melhor. Se usar canetinha, coloque uma folha embaixo da página.\n\nRespostas\nPágina 8: são 12 estrelas.\nPágina 14: 5, 1, 7, 3, 6, 2, 4.",
   arte="texto", mud=[("Só informações editoriais", "Informações editoriais, dica de material e respostas",
   "As páginas 3 a 16 têm desenho na frente e no verso, então canetinha pode vazar. E as atividades precisam de gabarito.")])
pg(3, "hist", "PREPARADO PARA UMA GRANDE AVENTURA?", """Oi, explorador! Oi, exploradora!

Você já parou para pensar como tudo começou?

O céu, os mares, as árvores, os animais, as flores e até você!

Pois prepare seus lápis de cor, porque vamos conhecer uma das histórias mais incríveis da Bíblia!

Ela tem luz, água, plantas, animais e um Criador muito especial.

Serão sete dias de descobertas!

Vamos nessa?""", "Expedição dos lápis", "Lápis de cor gigantes marcham em fila, como uma expedição. Os animais vão em cima deles.",
   "5 lápis grandes, coelho com mochila, passarinho com mapa, tartaruga, flores, nuvens, estrelas", "Letras no mapa ou nos lápis",
   mud=[("Oi, pequeno explorador!", "Oi, explorador! Oi, exploradora!", "Muitas leitoras serão meninas. A primeira linha do livro precisa falar com ela também.")])
pg(4, "hist", "ANTES DE TUDO… CADÊ TUDO?", """Imagine um lugar sem árvores, sem flores, sem passarinhos e sem nem uma formiguinha!

Não tinha sol, não tinha lua, não tinha nada disso!

Só águas profundas e muita escuridão.

Mas Deus já estava lá. E Ele tinha um plano incrível!

Ele ia criar um mundo cheio de cores, vida e coisas maravilhosas.

E sabe o que é mais impressionante?

Tudo estava prestes a começar!""", "O silêncio antes da festa", "A página mais vazia do livro. Ondas largas embaixo, muito branco em cima e um sopro de vento em curvas sobre as águas.",
   "Ondas grandes, linhas de vento, espaço em branco", "Astros, plantas, animais, pessoas e fundo preto", ref="Gênesis 1:1–2",
   mud=[("ERA UMA VEZ… O NADA!", "ANTES DE TUDO… CADÊ TUDO?", "“Era uma vez” é o código dos contos de fadas, e pais cristãos podem estranhar. O novo título mantém a graça."),
        ("Não tinha nada!", "Não tinha nada disso! Só águas profundas e muita escuridão. Mas Deus já estava lá.", "Gênesis 1:2 menciona as águas e a escuridão, então não era um “nada” completo."),
        ("Sem referência", "Gênesis 1:1–2", "Era a única página da história sem referência bíblica.")])
pg(5, "hist", "QUE VENHA A LUZ!", f"""Estava tudo escuro. Mas escuro de verdade!

Então Deus disse: “Haja luz!”

E a luz apareceu!

E Deus viu que a luz era boa!

Deus separou a luz da escuridão e chamou a luz de dia e a escuridão de noite.

Pronto! O primeiro dia estava completo!

Agora sim, a grande aventura tinha começado!""", "O primeiro clarão", "A luz nasce num canto e atravessa a página em diagonal. De um lado, raios largos. Do outro, curvas de escuridão se afastando.",
   "Raios largos, brilhos redondos, espirais, as mesmas ondas da página 4", "Sol, lua, estrelas, plantas, animais, rosto na luz e fundo preto",
   "Que tal deixar esse dia bem iluminado?", "Gênesis 1:3–5",
   [("Ilustração com estrelas", "Raios, brilhos e espirais", "As estrelas só aparecem no quarto dia. Colocá-las aqui contradiz o texto do próprio livro."),
    ("(novo)", "E Deus viu que a luz era boa!", "É o refrão de Gênesis 1. Repetido ao longo do livro, vira a frase que a criança fala junto.")], "diagonal")
pg(6, "hist", "UM CÉU PARA CHAMAR DE SEU!", """Depois da luz, chegou a hora de organizar as águas.

Deus fez um espaço enorme entre elas, separando as águas de baixo das águas de cima.

E chamou esse espaço de céu!

Agora imagine olhar para cima e ver tudo aquilo, pronto para receber as maravilhas que ainda estavam por vir.

A criação estava ficando cada vez mais incrível!""", "Água embaixo, água em cima", "Três faixas: nuvens gordinhas no alto, céu aberto no meio, onde fica o texto, e ondas brincalhonas embaixo.",
   "Nuvens de vários formatos, gotas, ondas, respingos, bolhas", "Sol, estrelas, pássaros, peixes, plantas e terra firme",
   "Qual cor você escolheria para pintar o céu?", "Gênesis 1:6–8",
   [("Deus fez a expansão dos céus", "Deus fez um espaço enorme entre elas", "“Expansão” é uma palavra difícil aos 4 anos. O sentido bíblico continua."),
    ("(refrão ausente de propósito)", "Sem “viu que era bom” neste dia", "O texto hebraico, base da maioria das Bíblias em português, não traz a frase no segundo dia.")], "moldura")
pg(7, "hist", "TERRA FIRME E UM MONTE DE VERDE!", f"""Chega de água para todo lado!

Deus reuniu as águas, formando os mares, e fez aparecer a terra seca.

Mas não parou por aí!

A terra começou a ficar cheia de plantas, árvores, flores e vegetação de todos os tipos.

{BOM}

Imagine quantas cores poderiam existir nesse jardim!

Agora sim, o mundo estava ganhando vida!""", "A terra acordou", "Colina redonda subindo do mar, com plantas brotando em alturas diferentes. Flores enormes no primeiro plano.",
   "Montanhas, árvores com frutas, flores grandes, cogumelos, samambaias, praia", "Insetos, qualquer outro animal, sol e estrelas",
   "Invente uma cor diferente para uma das flores!", "Gênesis 1:9–13",
   [("Fez aparecer a terra seca e reuniu as águas", "Reuniu as águas e fez aparecer a terra seca", "Segue a ordem de Gênesis 1:9."),
    ("Ilustração com pequenos insetos", "Sem insetos", "Os animais só começam no quinto dia.")])
pg(8, "hist", "SOL, LUA E UM MONTE DE ESTRELAS!", f"""Sabe quem chegou para iluminar ainda mais o céu?

O sol, a lua e as estrelas!

Deus criou os grandes luminares para iluminar a terra e marcar os dias, os anos e as estações.

{BOM}

Agora o céu tinha um espetáculo todos os dias!

De manhã, o sol aparecia. À noite, a lua e as estrelas brilhavam.

Que criação maravilhosa!""", "O espetáculo do céu", "O sol se espreguiça de um lado e a lua boceja do outro. Uma faixa de estrelas liga os dois.",
   "Sol e lua com rosto, exatamente 12 estrelas de tamanhos variados, nuvens, copas de árvores embaixo", "Pássaros, animais, pessoas e estrelas além das 12",
   "Quantas estrelas você consegue encontrar?", "Gênesis 1:14–19",
   [("Marcar os dias, as noites e as estações", "Marcar os dias, os anos e as estações", "É o que diz Gênesis 1:14."),
    ("Número de estrelas em aberto", "Exatamente 12", "Se a missão é contar, a resposta precisa existir.")])
pg(9, "hist", "O CÉU E O MAR FICARAM CHEIOS!", f"""Chegou a vez dos animais!

Deus criou os grandes animais aquáticos e todos os seres que vivem nas águas.

Peixes pequenos, peixes enormes e criaturas nadando pelos mares!

E o céu também ganhou novos moradores: as aves!

Agora tinha peixe nadando e passarinho voando!

{BOM}

Que festa na natureza!""", "Festa em dois andares", "A linha da água corta a página. Em cima, revoada. Embaixo, cardume. Uma baleia sorridente liga os dois com seu esguicho.",
   "Baleia, 5 peixes diferentes, tartaruga marinha, polvo, gaivota, tucano, beija-flor, coqueiros", "Animais terrestres, borboletas e pessoas",
   "Escolha seu peixe favorito e invente uma combinação de cores bem maluca!", "Gênesis 1:20–23",
   [("Ilustração com borboletas", "Borboletas a partir da página 10", "O quinto dia fala de seres das águas e aves. Assim evitamos a dúvida sobre os insetos.")])
pg(10, "hist", "UM MUNDO CHEIO DE ANIMAIS!", """A criação estava ficando cada vez mais movimentada!

Deus criou os animais terrestres: grandes, pequenos, rápidos, lentos e de todos os tipos.

Tinha animais que rugiam, outros que pulavam, outros que rastejavam e muitos que corriam por aí!

Mas ainda faltava algo muito especial.

Deus criou o ser humano à Sua imagem e semelhança: homem e mulher.

E deu a eles a responsabilidade de cuidar da criação.

E Deus viu que tudo era muito bom!""", "Todo mundo chegou", "Os animais formam uma roda ao redor do texto. Adão e Eva aparecem dos ombros para cima, atrás de um arbusto florido.",
   "Leão, elefante, girafa, coelho, tatu, lagarta, borboletas, casal sorrindo com cabelos cacheados, folhagem alta", "Roupas modernas, nudez aparente, animais assustadores e pecado ou serpente em destaque",
   "Qual desses animais você gostaria de conhecer de perto?", "Gênesis 1:24–31; 2:15",
   [("(novo)", "E Deus viu que tudo era muito bom!", "O refrão muda no sexto dia (Gênesis 1:31). É o ponto alto da história."),
    ("Gênesis 1:24–31", "Gênesis 1:24–31; 2:15", "O cuidado com a criação aparece com mais clareza em 2:15.")], "moldura")
pg(11, "hist", "ATÉ DEUS DESCANSOU!", """Depois de criar tantas coisas maravilhosas, chegou o sétimo dia.

Deus terminou Sua obra de criação e descansou.

Não porque estava cansado, viu? É que estava tudo pronto!

Ele abençoou esse dia e o separou como um dia especial.

E sabe o que podemos aprender com isso?

Que descansar também é importante!

Até uma aventura incrível precisa de uma pausa!""", "A soneca do mundo", "Um leão dorme com um passarinho na juba. Do sonho dele sobe uma nuvem grande e vazia, onde a criança desenha.",
   "Leão, ovelha, passarinho, árvore de copa larga, rede de folhas, flores, nuvem em branco ocupando cerca de um terço da arte", "Representar Deus dormindo ou deitado",
   "Desenhe um lugar bem tranquilo onde você gostaria de descansar!", "Gênesis 2:1–3",
   [("(novo)", "Não porque estava cansado, viu? É que estava tudo pronto!", "Responde à pergunta que toda criança faz, de acordo com Isaías 40:28."),
    ("Paisagem ocupando tudo", "Paisagem com uma nuvem em branco", "A missão pede para desenhar, mas não havia espaço para isso.")])
pg(12, "hist", "OLHA QUANTA COISA LINDA!", """Sete dias!

Um mundo inteiro!

E tantas coisas maravilhosas!

Olhe ao seu redor. As plantas, os animais, o céu, os mares e tudo o que faz parte da criação nos lembram dessa grande história.

Que tal olhar com atenção e descobrir ainda mais detalhes?""", "O mundo visto do alto", "Vista aérea, como um mapa ilustrado: mar, praia, floresta, montanhas e céu, em faixas que se encaixam.",
   "Baleia, barra de praia, floresta, rio em curva, montanhas, bando de aves, sol e lua em cantos opostos", "Repetir poses das páginas 8 a 10")
pg(13, "ativ", "DETETIVE DA CRIAÇÃO!", """Vamos testar sua atenção?

Encontre na ilustração:
• Um sol
• Uma lua
• Três estrelas
• Dois peixes
• Uma borboleta
• Uma árvore com frutos
• Um pássaro
• Uma flor diferente de todas as outras""", "O jardim dos esconderijos", "Jardim cheio de formas que enganam o olhar. O sol está no miolo de uma flor, a lua numa folha e os peixes num laguinho.",
   "Itens nas quantidades exatas da lista. Todas as flores são margaridas, menos uma com pétalas de coração. Uma lupa como enfeite", "Itens da lista em quantidade extra",
   mud=[("Uma flor diferente", "Uma flor diferente de todas as outras", "Fica claro o que procurar. Só uma flor terá pétalas de coração.")])
pg(14, "ativ", "QUEM VEIO PRIMEIRO?", """Você consegue organizar os acontecimentos?

Escreva de 1 a 7 na ordem da criação:

(  ) Peixes e aves
(  ) Luz
(  ) Descanso
(  ) Terra, mares e plantas
(  ) Animais terrestres e seres humanos
(  ) Céus e águas
(  ) Sol, lua e estrelas""", "Sete selinhos", "Sete desenhos pequenos em formato de selo, cada um com um círculo vazio para o número.",
   "Peixe com ave, clarão, ovelha dormindo, broto na terra, leão com casal, nuvem sobre onda, sol com lua", "Números dentro da arte", arte="grade",
   mud=[("Lista já na ordem certa, do 1 ao 7", "Lista embaralhada", "Do jeito que estava, a resposta era só numerar de cima para baixo.")])
pg(15, "ativ", "AGORA É SUA VEZ!", """Vamos conversar?

1. Qual foi a parte mais divertida dessa história?
2. Qual animal você mais gostou de conhecer?
3. Por que você acha importante cuidar da natureza?
4. O que você agradeceria a Deus hoje?

Convide um adulto para conversar com você!""", "Piquenique de perguntas", "Uma família em cima de uma toalha xadrez, embaixo de uma árvore, com o livro aberto no meio.",
   "Mãe, pai, menina, menino, avó, cachorro, cesta, frutas, pássaros curiosos", "Texto no livro aberto")
pg(16, "ativ", "TURMA DOS EXPLORADORES DA CRIAÇÃO!", """Parabéns!

Você terminou essa aventura e descobriu como Deus criou um mundo cheio de maravilhas!

Este certificado pertence a: ______________

Data: ______________

Assinatura: ______________""", "Certificado", "Moldura larga e festiva com o centro livre para escrever.",
   "Estrelas, sol, lua, flores, folhas, peixe, coelho e passarinho segurando uma fita", "Detalhes atrás das linhas de escrita", arte="moldura",
   mud=[("PEQUENO EXPLORADOR DA CRIAÇÃO!", "TURMA DOS EXPLORADORES DA CRIAÇÃO!", "Vale para meninas e meninos. A turma também pode continuar nos próximos volumes.")])
C = [
 ("Portão do jardim secreto", "Visão bem de perto, na altura de uma joaninha. As flores parecem árvores.", "Flores gigantes, joaninha, caracol, abelha, ouriço, cogumelos", "Página 7: lá é paisagem ampla, aqui é tudo de pertinho"),
 ("A foto da turma", "Animais em fileiras, como em foto de escola. Um pisca, outro faz careta.", "Elefante, zebra, macaco, porco, canguru, preguiça e girafa se agachando para caber inteira", "Página 10: lá é cena natural, aqui é retrato com humor"),
 ("A cidade do fundo do mar", "Corais empilhados como prédios, com moradores nas janelas.", "Polvo, cavalo-marinho, água-viva, caranguejo, peixe-palhaço, estrela-do-mar, conchas", "Página 9: aqui não há linha d’água nem baleia"),
 ("Trânsito nas nuvens", "Aves seguem caminhos de nuvem, do entardecer às primeiras estrelas.", "Coruja, tucano, flamingo, arara, pato apressado, ninho com filhotes", "Página 8: aqui as aves são as protagonistas"),
 ("Abraço do dia e da noite", "Mandala circular: sol e lua se encaixam num só desenho, com simetria.", "Rostos do sol e da lua, raios, pétalas, estrelas grandes", "Página 8: aqui não há paisagem, só ornamento"),
 ("O caminho do rio", "O rio desce em S da montanha até o primeiro plano e conduz o olhar.", "Montanhas, cachoeira, pinheiros, pedras, ponte de tronco caído, flores", "Página 12: aqui a vista é do chão e não há mar"),
 ("A torre dos amigos", "Animais empilhados uns sobre os outros, tentando alcançar uma fruta.", "Hipopótamo, tartaruga, ovelha, raposa, coelho, pintinho no topo", "Página 19: aqui há ação, não pose"),
 ("Os sete dias em caracol", "Espiral que começa na luz, no centro, e termina no descanso, na borda.", "Clarão, nuvem e onda, broto, sol e lua, peixe e ave, animais e casal, ovelha dormindo", "Páginas 1 e 12: aqui a leitura é em sequência"),
]
for i, (c, comp, el, dif) in enumerate(C):
    n = 17 + 2*i
    pg(n, "pint", c, "", c, comp, el, "Textos, cinza e preenchimento preto", arte="cheia")
    P[-1]["dif"] = dif
    pg(n+1, "verso", "Verso em branco", arte="vazia")
assert [p["n"] for p in P] == list(range(1, 33))
if __name__ == "__main__":
    for p in P: print(p["n"], p["titulo"], len(p["texto"].split()))
