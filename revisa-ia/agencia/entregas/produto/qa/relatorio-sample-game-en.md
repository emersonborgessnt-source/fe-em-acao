# Relatório · Jogo de exemplo em inglês (3rd grade Math)

Data: 21/12/2026 · Técnico de lançamento

## 1. O que foi entregue

| Arquivo | O que é |
|---|---|
| `entregas/produto/sample-3rd-grade-math-review-sheet.md` | Folha de revisão fictícia de 3rd grade (marcada no topo como SAMPLE), 4 partes, 10 itens cada, com gabarito |
| `entregas/produto/sample-game-3rd-grade-math-en.html` | O jogo (arquivo único, 99 KB, inglês americano) |
| `entregas/produto/qa/static-audit.js` | Auditoria do código: rede, sintaxe, gabarito, aritmética, contraste, marca |
| `entregas/produto/qa/browser-test.js` | Teste de navegador com Playwright (4 rodadas) |
| `entregas/produto/qa/ad-prints.js` | Gera os prints dos anúncios |
| `entregas/produto/qa/static-audit-result.txt` e `browser-test-result.txt` | Saída completa dos testes |
| `entregas/produto/qa/shots/` | Prints de QA (390 e 1440) |
| `entregas/produto/prints/` | Prints para os anúncios (390x844, escala 2) |

Para rodar de novo: `cd revisa-ia/agencia/entregas/produto/qa && node static-audit.js && node browser-test.js && node ad-prints.js`

## 2. Escolhas (Passo 3 do prompt, "You pick")

| Item | Escolha | Motivo |
|---|---|---|
| Tema | **Moonbase Math Mission**: uma base na Lua que a criança "liga" resolvendo matemática | Espaço e robôs funcionam para meninos e meninas de 8 anos nos EUA, não dependem de franquia e combinam com o conteúdo (níveis, missão, "power up") |
| Estilo | Ilustração divertida (Playful Illustration) com volume leve | Leve no celular, desenhado em SVG e CSS, sem imagem externa |
| Personagem | **Nova, o robô da base lunar** (original, desenhado em SVG: cabeça com visor, olhos que piscam, antena que balança, "×" no peito) | Mascote neutro, simpático e ligado à matéria. Evitei nomes de personagens conhecidos ("Bolt", por exemplo, é um filme da Disney) |
| Paleta "Moon Mission" | Principal `#24185A` (violeta cósmico) · Secundária `#6CF5D0` (menta lunar) · Alertas `#FF9E3D` (laranja foguete) · neutros branco e `#0E0A24` | Fundo escuro como o céu, menta com contraste alto para leitura, laranja como acento (conversa com o laranja da marca no briefing) |
| Título | Moonbase Math Mission | Sem nome de criança |
| Jogador | "Math Explorer" no lugar do nome | Jogo para muitas famílias |
| Marca | `const BRAND = {name: "Worksheet Arcade", by: "by Revisa", tagline: "Their schoolwork. Their game."}` no topo do script. Aparece na capa ("Worksheet Arcade by Revisa" + tagline), no rodapé do menu lateral e no `<title>` | Atualizado com a decisão do diretor recebida durante o trabalho |
| Chaves de armazenamento | `revisaia_math_3rdgrade_sample_v1` (progresso) e `revisaia_math_3rdgrade_sample_v1_sound` (preferência de som, não apagada no Recomeçar) | Seção 10 |

Contrastes medidos (WCAG): texto das questões 17,3:1; alternativas 15,5:1; acerto (tinta sobre menta) 14,4:1; erro (tinta sobre laranja) 9,4:1; feedback de erro 11,9:1; títulos 12,9:1. Todos acima de 7:1 onde o prompt exige.

## 3. Conteúdo: 4 fases, 40 questões, 23 cartões de estudo

| Fase | Forma do selo | Questões | Tipos | Cartões |
|---|---|---|---|---|
| 1 · What Multiplying Means (grupos iguais, adição repetida, arrays, fatores e produto, ordem dos fatores) | círculo | 10 | múltipla escolha 5, completar 1, V/F 1, ligar 1, várias respostas 1, classificar 1 | 6 |
| 2 · Times 2, 5, and 10 (dobro, contar de 5 em 5 e de 10 em 10, nickel e dime) | hexágono | 10 | múltipla escolha 4, completar 1, V/F 1, várias respostas 1, ligar 1, ordenar 1, classificar 1 | 6 |
| 3 · Times 3 and 4 (contar de 3 em 3, "double, double", usar um fato conhecido, fatos invertidos) | estrela | 10 | múltipla escolha 3, completar 3, V/F 1, ligar 1, várias respostas 1, ordenar 1 | 4 |
| 4 · Place Value to 1,000s (casa, valor do dígito, forma expandida, por extenso, zero, blocos base dez, comparar) | escudo | 10 | múltipla escolha 4, completar 2, V/F 1, ligar 1, ordenar 1, várias respostas 1 | 7 |

A tabuada do 6 ficou de fora: a fase 3 já tinha material suficiente com 3 e 4, e incluir o 6 deixaria a folha mais longa que uma revisão típica.

**Questões criadas ou adaptadas (o prompt manda avisar o adulto):**
- m1: a folha pede para *desenhar* 3 grupos de 4; o jogo mostra o desenho e pede para reconhecer ("3 groups of 4"), conforme a regra de transformar desenho em reconhecimento.
- m8: a folha pergunta quais são os fatores e o produto; no jogo virou "qual frase está errada".
- m10: a folha tem um item (sacos com 4 e 6 maçãs); acrescentei 3 itens (pratos, caixas de giz, copos de uva).
- f8: a folha pede 4 contas; no jogo virou "ordene do menor produto para o maior".
- t10: a folha pede para completar a contagem de 4 em 4; no jogo virou "toque na ordem".
- p10: os nomes "Team Comet" e "Team Star" foram inventados.
- m8, f10, t10 citam a personagem Nova.
- Cartões: pronúncias ("How to say it") e o cartão "Skip counting" com o sapo foram acrescentados para explicar o vocabulário. Nada fora do conteúdo da folha.

## 4. Resultado dos testes

**Auditoria estática: 88 de 88 passaram.**
- Busca da seção 14: "http", "fetch", "XMLHttpRequest", "@import", "<link" com 0 ocorrências. Busca extra: WebSocket, sendBeacon, iframe, url(, atributo src, document.cookie, img, audio/video, @font-face também com 0.
- Sintaxe do script: ok.
- 4 fases × 10 questões, ids únicos, índices de resposta válidos, cada gabarito confere consigo mesmo.
- Aritmética: 26 fatos, pares e ordenações conferidos por código (por exemplo, "5 × 8 = 45" só aparece como a alternativa errada marcada em "qual está errada").
- 15 pares de contraste: ok.
- Nenhum texto copiado do jogo em português (sem Manu, Biscoito nem Cozinha).

**Navegador (Playwright + Chromium, via file://): 92 de 92 passaram.**

| Teste | Resultado |
|---|---|
| Zero requisições de rede | **Passou** nas 4 rodadas. Só o próprio arquivo (2 vezes na rodada com recarregar) |
| Nenhum erro ou aviso no console e nenhum erro de página | **Passou** nas 4 rodadas |
| Sem rolagem horizontal em 390x844 | **Passou** em todas as telas, nas 40 questões (antes e depois de responder), nos 23 cartões, comemorações, menu e popups |
| Sem rolagem horizontal em 1440x900 | **Passou** (40 questões jogadas pela interface) |
| Texto cortado ou palavra quebrada no meio em 390px | **Passou** na versão final (na primeira versão, **falhou**: ver seção 5) |
| Fluxo: capa → mapa → Modo Estudar (todos os cartões) → fase 1 com 3 erros (múltipla escolha, ligar, várias respostas) | **Passou** |
| Feedback: "✓ Great job!" / "✗ Let's try again!", "Correct answer:", aviso do Oops Notebook, questão travada depois de responder | **Passou** |
| "Review words" dentro da questão abre os cartões e volta para a mesma questão | **Passou** |
| Oops Notebook recebe os 3 erros, mostra o selo "3" na barra inferior; refazer a questão marca "Fixed!" sem mudar os pontos e libera a conquista | **Passou** |
| Comemoração de fase: textos, 7/10 = 2 estrelas, 10/10 = 3 estrelas, KEEP EXPLORING volta ao mapa, uma vez por fase | **Passou** |
| Recarregar a página mantém o progresso (respostas, pontos, erros, comemoração) e a capa mostra CONTINUE | **Passou** |
| localStorage só com as 2 chaves do jogo e só progresso | **Passou** |
| Popup "Want to study first? 📖" ao jogar sem estudar | **Passou** |
| Sequência de acertos (🔥 Streak) e conquistas | **Passou** |
| Comemoração final "YOU DID IT! MISSION COMPLETE!" → tela final | **Passou** |
| Modo treino de fase concluída não muda os pontos | **Passou** |
| Menu lateral abre, fecha pelo fundo e fecha ao escolher atalho; barra inferior com 4 itens | **Passou** |
| Barras de cima e de baixo acima do conteúdo | **Passou** |
| Música desligada por padrão; chaves de som e música funcionam | **Passou** |
| Recomeçar: Cancelar mantém tudo; confirmar zera os 10 itens da seção 10 e mantém a preferência de som | **Passou** (os 10 itens checados um a um) |
| "Play again" da tela final usa a mesma rotina do Recomeçar | **Passou** |
| Movimento reduzido (`reducedMotion: 'reduce'`): fundo flutuante desligado, foguete pulado, cartão da comemoração visível na hora, fluxo completo de uma fase | **Passou** |
| Sem áudio (AudioContext e speechSynthesis removidos): botão mostra 🔇, aviso amigável, menu explica, botões 🔊 escondidos, jogo funciona | **Passou** |
| 14 sons renderizados offline: têm áudio e não saturam (pico máximo 0,22) | **Passou** |
| Tempo de carregamento (file://, 390px) | **Passou**: DOMContentLoaded 25 ms, load 28 ms. Arquivo de 99 KB |

**O que NÃO foi testado:**
- Som ouvido de verdade (só renderizado e medido). Volume e timbre precisam de alguém ouvindo.
- Voz de leitura: o Chromium sem interface no Linux não tem voz instalada, então os botões 🔊 ficam escondidos nos testes. A montagem do texto falado ("3 × 6" vira "3 times 6", "¢" vira "cents") não foi ouvida.
- Celular real (iPhone/Safari, Android/Chrome), toque real e vibração.
- Música parando com a aba em segundo plano (`visibilitychange`).
- Navegador com localStorage bloqueado (modo privado antigo do Safari). O código tem try/catch, mas não testei.
- Leitor de tela.
- Revisão pedagógica por um professor americano: os gabaritos foram conferidos por mim e por script, mas a linguagem para 8 anos merece um olhar humano antes do anúncio.

**Sobre os prints dos anúncios:** como o navegador de teste não tem voz, o `ad-prints.js` simula **uma voz en-US só no navegador de teste**, para os botões 🔊 aparecerem como aparecem num celular ou computador com voz em inglês. O arquivo do jogo não foi alterado para isso. Os prints mostram estados reais do jogo; o placar e a sequência nos prints vêm de jogadas feitas pelo script.

Prints (390x844, escala 2, sem toasts): `01-cover.png`, `02-map.png` (fase 1 completa com 3 estrelas), `03-study-card.png` (Valor do dígito com tabela de casas), `04-question-correct.png` (7 dimes, acerto com explicação), `04b-question-correct-compact.png` (3 × 6, mais compacto para formatos quadrados), `05-celebration.png`.

## 5. O que mudou entre a primeira versão e a final

1. **Antes do primeiro teste (revisão visual):** troquei um emoji verde (🟢) por ⭐ para respeitar as 3 cores; textos matemáticos grandes ("3 × 4 = 12", "3,482 > 3,428") ganharam um tamanho que cabe em 390px.
2. **Marca:** `BRAND.name` passou de vazio para "Worksheet Arcade", conforme a decisão do diretor. Testes e prints foram refeitos depois da troca.
3. **Bug encontrado pelo QA (o principal):** nas alternativas em duas colunas, em 390px sobravam ~44 px para o texto, e "True", "False", "3,000", "6,275", "2,580" e "40¢" quebravam no meio. Correção: duas colunas só quando a resposta mais longa tem até 6 caracteres, com espaçamento interno menor; as outras ficam em uma coluna. As alternativas de "várias respostas" passaram para uma coluna no celular.
4. Pronúncias com hífen ("uh-DISH-un") não quebram mais de linha.
5. Moedas: o emoji 🪙 aparece dourado, e dime e nickel são prateados. Passei a desenhar as moedas em CSS, prateadas e com o valor escrito ("10¢", "5¢"), o que também ensina.
6. Capa mais compacta (robô menor, fala mais curta), para a tagline aparecer inteira em 390x844.
7. Ajustes só nos testes: clique com `scrollIntoView` + `force` (o botão START pulsa e nunca fica "estável"); dois falsos positivos da busca de rede ("cookies" numa questão e `var src=` no áudio) passaram a ser buscados por padrão real, mantendo a busca literal da seção 14; os sons curtos passaram a ser avaliados pelo pico, não pela média.

## 6. Pontos do prompt mestre para o copywriter ajustar

1. **"📖 Study words" e "📖 Review words" em Math.** Os rótulos são fixos no prompt, mas soam estranhos para matemática. Mantive para seguir à risca. Sugestão: "📖 Study" / "📖 Review" ou rótulo por matéria.
2. **Nome da criança opcional sem plano B.** A seção 11 manda "WAY TO GO, <NAME>!" e a 7.3 manda falar "Great job, Mia!", mas não diz o que fazer sem nome. Usei "Math Explorer". Sugestão: definir um tratamento padrão ("WAY TO GO, SUPERSTAR!" ou um apelido ligado ao tema).
3. **Marca dentro do jogo.** O prompt não diz se o jogo mostra "Worksheet Arcade by Revisa", onde mostra, nem se fica num único lugar fácil de trocar. Sugestão: uma regra curta (capa + menu, discreto, nunca link).
4. **Quebra de palavra no celular.** O prompt pede 390px, mas não proíbe palavra quebrada no meio. Foi o bug real desta rodada. Sugestão: "No answer text may break in the middle of a word at 390 px. Use one column when two columns are too narrow."
5. **Variedade nas fases de tabuada.** "Each question checks a different aspect" é difícil em fluência de fatos, onde calcular é o próprio conteúdo. Sugestão: dar exemplos de variedade para fatos (estratégia, contagem, dinheiro, achar o erro, fato invertido, ordenar produtos).
6. **Objetos reais com cor real.** A regra das 3 cores libera "cores naturais" nas imagens, mas emojis nem sempre têm a cor real (🪙 é dourado; dime e nickel são prateados). Sugestão: para dinheiro, relógio e medidas, desenhar com o valor escrito, sem depender de emoji.
7. **Voz que não existe ou que carrega depois.** "Hide the buttons if the device has no voice" não diz o que fazer enquanto as vozes ainda carregam (no Chrome elas chegam depois). Implementei: esconde até achar uma voz en e mostra quando o evento `voiceschanged` chega. Vale escrever isso no prompt.
8. **Top bar em 390px.** Menu, pontos, sequência, som e Recomeçar com 56 px cada praticamente lotam a barra, e o título precisa sumir no celular. Vale dizer que o título pode sair no celular.
9. **Modo treino e pontuação.** O prompt não diz o que acontece ao jogar de novo uma fase concluída, nem se refazer do Oops Notebook dá pontos. Usei o padrão do jogo em português (treino e revisão não mudam os pontos). Sugestão: deixar isso explícito.
10. **Seção 15 (entrega) para o lead magnet.** O jogo de exemplo não tem conversa com um adulto, então "DOWNLOAD GAME" e a caixa vermelha não se aplicam aqui. A página do lead magnet precisa levar essa explicação (só neste aparelho, sem internet, nada é enviado).
11. **Fonte.** O briefing usa Plus Jakarta Sans, mas o prompt proíbe fonte da web dentro do jogo. Usei fontes do sistema (arredondadas quando existem). Isso é correto pela COPPA, mas vale registrar que o jogo não terá a fonte da marca.
12. **Prefixo da chave.** O prompt sugere `revisaia_<subject>_<game>_v1`. Com a marca nova, decidir se o prefixo continua "revisaia" (não aparece para o usuário; mantive).

## 7. Texto de entrega ao adulto (seção 15), para reaproveitar na página do lead magnet

> **DOWNLOAD GAME**
>
> **HOW TO USE:** Download the game and open the file in the web browser on your phone, tablet, or computer. No app to install.
>
> Progress is saved only on that device and browser and won't sync between devices. A new version of the game starts fresh. The game doesn't connect to the internet and doesn't send any information anywhere.
>
> **What's inside:** 4 levels and 40 challenges from a 3rd grade review on multiplication (equal groups, arrays, facts for 2, 3, 4, 5, and 10) and place value to the thousands, with Study cards before every level, an Oops Notebook for missed questions, sounds, and celebrations.
>
> **Things to double-check:** this sample uses a made-up review sheet. A few questions were adapted or added (listed in the review notes), and the team names in one word problem are made up.
>
> **Tested:** it runs with no internet, no errors, no sideways scrolling on phone or computer, it saves progress, and Start Over works. **Not tested:** sound heard on a real device, read-aloud on a real device, real phones.
