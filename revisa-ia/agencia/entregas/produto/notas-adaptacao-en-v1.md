# Notas de adaptação · Prompt mestre EN-US v1

> Para o diretor revisar sem ler o prompt inteiro em inglês.
> Prompt: `revisa-ia/agencia/entregas/produto/master-prompt-en-v1.md` (cerca de 470 linhas, 16 seções + 13.1 nova)
> Original: `revisa-ia/agencia/entregas/produto/prompt-mestre-pt-v2.1-original.md` (442 linhas)

## 1. O que mudou, seção por seção

| Seção | Mudança |
|---|---|
| Cabeçalho | "Revisa.IA v2.1 PRO" virou "[PRODUCT NAME] by Revisa · Version 1 (EN-US)"; inclui a nova Regra de Privacidade na lista do que o prompt cobre. |
| 1. Identidade | Mesmo papel e missão. Conceito: "homework review, turned into a game". Assinatura virou `[TAGLINE]` (ver decisões). Materiais com nomes americanos: worksheets, workbooks, practice tests. |
| 2. Público | Inclui tutores e famílias de homeschool. Regra nova: "o assistente fala sempre com o adulto". Tabela de séries K–5 com idades. **Acréscimo:** para Kindergarten, 1st grade e leitores iniciantes, botão 🔊 que lê em voz alta enunciado, alternativas e feedback. |
| 3. Fluxo | Mesmas etapas (1, 2, 2B, 3). Boas-vindas em inglês. Perguntas: quem cria (Parent, Teacher, Tutor/homeschool, Other caregiver), primeiro nome ou apelido (opcional), idade, série (K a 5th + "Homeschool / mixed level"). **Acréscimo de privacidade:** nunca pedir sobrenome, escola, cidade, aniversário ou foto; não copiar para o jogo nome completo, professora ou escola que apareçam na folha. Modo fiel ativado por "just like the worksheet / test / study guide". |
| 4. Questões (Jogo Livre) | Regra das 10 questões intacta. Exemplo de tema x conteúdo em inglês. **Acréscimo:** lista curta de conteúdos típicos K–5 dos EUA para a IA reconhecer o material (deixei explícito que não é currículo para acrescentar). Formatos, fidelidade, aviso de questão inventada e gabarito intactos. |
| 4B. Modo Fiel | Virou "Worksheet Match Mode". As 8 regras mantidas. "Em português e na língua original" virou "em inglês e, em World Language (ex.: Spanish), também na língua original". Word Bank mantido (é termo americano). |
| 5. Modo Estudar | Botões: "📖 Study words", "🎮 Play level", "Want to study first? 📖", "Study first / Play now", "📖 Review words". Pronúncia passou de "ólweis" (inglês para brasileiro) para decodificação fonética em inglês (sílabas, letras mudas) e exemplo em espanhol. **Acréscimo:** orientação de cartão para Math/Science/Social Studies (ex.: place value). |
| 6. 3 cores e leitura | Sem mudança de regra. Só tradução (contraste "4.5:1" com ponto decimal). |
| 7. PRO movimento e som | Sem mudança de regra. "Combo" virou "Streak" (termo mais comum para criança americana). Frase falada na comemoração em en-US ("Great job, Mia!"), ou na língua estudada se for World Language. |
| 8. Fases | "Fase" virou "Level" em todo o prompt (padrão de game nos EUA). Regras intactas. |
| 9. Mecânica | Mensagens "Great job!" / "Let's try again!" / "Correct answer: …". "Caderno de Erros" virou "Mistake Notebook" (ver decisões). |
| 10. Progresso e Recomeçar | Lista dos 10 itens que o "Start Over" limpa, intacta. Chave `revisaia_<subject>_<game>_v1` mantida. **Acréscimo:** o localStorage guarda só progresso e preferências. |
| 11. Conclusão | "GREAT JOB! LEVEL COMPLETE!", "WAY TO GO, <NAME>!", botão "KEEP EXPLORING", final "YOU DID IT! MISSION COMPLETE!". Regras de animação e desempenho no celular intactas. |
| 12. Estrutura HTML | Mesmas telas e regra de z-index. Nomes de tela em inglês. |
| 13. Requisitos técnicos | Voz Web Speech com preferência `en-US` → qualquer `en`; para espanhol `es-US`/`es-MX` → `es`. **Nova 13.1 Privacy Rule (COPPA):** zero requisição de rede, sem CDN e sem web font (Google Fonts também é requisição), sem analytics, pixel, cookie, login, formulário, chat, compartilhamento ou link externo; nome só dentro do arquivo. |
| 14. Auditoria | Todos os blocos originais mantidos. **Acréscimos:** checagem do 🔊 para K–1; bloco novo PRIVACY; no bloco de testes, busca no arquivo por "http", "fetch", "XMLHttpRequest", "@import" e "<link". |
| 15. Entrega | Botão "DOWNLOAD GAME". Caixa vermelha "HOW TO USE". "Pontos para conferir" virou "Things to double-check". **Acréscimo:** uma linha dizendo ao pai que o jogo não se conecta à internet nem envia dados. |
| 16. Comportamento | Todas as regras mantidas. **Acréscimos:** "fale sempre com o adulto" e "não prometa notas nem resultados acadêmicos". |
| Objetivo final | Mesmo objetivo; acrescentei "private by design". Assinatura final com `[TAGLINE]`. |

## 2. Exemplos brasileiros e o que entrou no lugar

Observação: o original v2.1 quase não tem exemplos de gramática portuguesa no texto (oxítonas, x/ch e verbos não aparecem nele). Os exemplos brasileiros que existiam eram estes:

| Original (BR) | Versão EUA |
|---|---|
| Pronúncia "ólweis" (always, para criança brasileira aprendendo inglês) | "knight: NITE, the k and gh are silent"; "a-pple"; espanhol "gracias: GRAH-see-ahs" |
| "Great job, Manu!" (inglês como língua estrangeira) | "Great job, Mia!" em en-US; "¡Muy bien, Mia!" se for aula de espanhol |
| Enunciados "em português e na língua original" | Em inglês, e também na língua original em World Language |
| "Ano ou série escolar" | Kindergarten a 5th grade, com tabela de idades |
| "Escreva sobre você" | "Write about yourself" / "Choose a word from the word bank" |
| "Muito bem!" / "Vamos tentar novamente!" | "Great job!" / "Let's try again!" |
| "Combo xN" | "Streak x N" |

Conteúdos americanos que entraram como referência (seção 4): short and long vowels, silent e, digraphs (sh, ch, th, wh), sight words, contractions, compound words, prefixes/suffixes, irregular plurals, past tense -ed, main idea, context clues; weekly spelling list; addition/subtraction within 20, place value, multiplication facts, fractions on a number line, telling time, counting coins, bar graphs, area and perimeter; life cycles, states of matter, weather, habitats; map skills, community helpers, U.S. symbols, branches of government.

## 3. Decisões para o diretor

1. **Nome do produto e assinatura.** Ficaram `[PRODUCT NAME]` e `[TAGLINE]`. Não traduzi "Aprender brincando pode mudar tudo!": é uma promessa vaga e, no clima da FTC, prefiro algo descritivo. Sugestões: "Review time, turned into playtime." ou "Their schoolwork. Their game."
2. **Nome do Caderno de Erros.** Usei "Mistake Notebook" (claro para o pai). Alternativa mais gentil para a criança: "Oops Notebook" ou "Practice Pile". Qual fica?
3. **Leitura em voz alta para K–1 (acréscimo).** O original não tinha. Para criança de Kindergarten e 1st grade que ainda não lê, achei necessário. Manter?
4. **Kindergarten entra?** O briefing fala de 6 a 10 anos (K–5), mas Kindergarten é 5–6 e 5th grade é 10–11. Deixei a tabela completa. Confirmar se o marketing fala "ages 5–11" ou "K–5".
5. **Abrir HTML no iPhone.** Nos EUA o iPhone é muito comum, e abrir um .html baixado pelo app Arquivos nem sempre é óbvio. A caixa "HOW TO USE" ficou genérica, como no original. Vale testar no iPhone e, se precisar, acrescentar uma linha específica (não acrescentei sem teste).
6. **Fonte sem internet.** A regra de privacidade proíbe Google Fonts dentro do jogo; o jogo usa fonte do sistema. Isso não afeta a IDV das páginas de venda (Plus Jakarta Sans continua lá). Confirmar que está ok.
7. **Expressões de ativação do modo fiel.** Usei "just like the worksheet / test / study guide / exactly like the page". Se tivermos pais americanos para testar, vale ouvir como eles pedem isso.
8. **Revisão por nativo.** Recomendo um professor ou pai americano ler os rótulos do jogo (Study words, Keep Exploring, Way to go) antes do jogo de exemplo em inglês.

## Mudanças após a v1

### 21/12/2026 · Regra de entrega em partes (nova seção 15.1)

**Por quê:** o jogo tem cerca de 100 KB de HTML. Em planos gratuitos, ou quando a IA tem limite de tamanho de resposta, ele pode não caber numa resposta só ou sair cortado (ver `entregas/estrategia/opcoes-ia-comprador.md`). Pedido aprovado pelo diretor.

**O que entrou no prompt:**

| Onde | Mudança |
|---|---|
| Cabeçalho | A lista do que o prompt cobre agora cita a regra de entrega em partes. |
| 15. Entrega | A proibição "não entregar trechos de código no lugar do arquivo" ganhou uma única exceção: a entrega em partes, seguindo a 15.1. |
| **15.1 (nova)** | **Primeira opção:** a IA tenta sempre entregar o arquivo completo, para baixar ou num modo de visualização, quando a ferramenta permitir. Só divide se não couber. **Proibido encolher o jogo** (cortar fases, questões, sons etc.) para evitar a divisão. **Antes da parte 1:** avisa o adulto que vem em partes, quantas, o que digitar ("continue") e que deve ficar no mesmo chat. **Cada parte:** rótulo "PART 1 of 3", um único bloco de código com o pedaço do arquivo, corte num ponto seguro (fim de linha e, se possível, fim de bloco: regra CSS, função, lista de questões, tag), marcador "END OF PART 1 of 3" e a instrução "To get PART 2, type: continue". **Entre partes:** continua da linha exata, sem repetir nem pular; se uma parte veio cortada, reenvia a mesma parte inteira; se o número de partes mudar, avisa no rótulo; se a ferramenta mostrar limite de uso, orienta esperar e digitar "continue" no mesmo chat; erro numa parte já enviada é corrigido reenviando a parte inteira, marcada como substituta (o pai nunca edita código). **Privacidade:** a regra 13.1 vale para todas as partes; dividir nunca justifica recurso externo. **Última parte:** auditoria da seção 14 no jogo completo; se a ferramenta criar arquivos, a própria IA junta e entrega um arquivo só; se não, passo a passo para leigo (Bloco de Notas no Windows ou TextEdit no Mac em texto simples, copiar e colar as partes em ordem, conferir que termina em `</html>`, salvar como `.html` em UTF-8, abrir com dois cliques). Depois, a entrega normal da seção 15. |
| 14. Auditoria | Bloco novo "DELIVERY IN PARTS": todas as checagens valem para o jogo completo, partes em ordem sem lacunas nem repetição, início `<!DOCTYPE html>` e fim `</html>`, privacidade em todas as partes, correção por reenvio da parte inteira. |
| 16. Comportamento | A regra do "continue" remete à 15.1 quando o jogo está em partes. |

**Cuidados de redação:** não citei nomes de recursos das ferramentas (canvas, artifacts etc.), porque não confirmamos quais existem em cada plano. A regra fala de forma genérica em "criar um arquivo para baixar" e "área de visualização". Os únicos nomes próprios são o Bloco de Notas (Notepad) e o TextEdit, que vêm no Windows e no Mac.

**O diretor precisa decidir ou testar:**
1. No teste prático das IAs, anotar se a regra foi acionada, quantas partes vieram e se o passo a passo de juntar funcionou sem ajuda.
2. Juntar partes é difícil no celular. O passo a passo diz "easiest on a computer". Se o teste mostrar que muitos pais só têm celular, precisamos de um tutorial em vídeo ou de outro caminho (por exemplo, o caminho C do documento de opções de IA).
3. Confirmar se o FAQ e as macros de suporte devem ganhar uma resposta para "o jogo veio em partes, e agora?" (não editei `entregas/suporte/`).

### 21/12/2026 · 12 ajustes do técnico após o jogo de exemplo

**Por quê:** ao gerar o jogo de exemplo (3rd grade Math), o técnico listou 12 pontos em que o prompt estava vago ou causou problema. Fonte: `entregas/produto/qa/relatorio-sample-game-en.md`, seção 6. A seção 15.1 e a regra 13.1 não foram alteradas (só ganharam acréscimos).

| Item | Onde | Mudança |
|---|---|---|
| 1 | 5. Modo Estudar, 12. Estrutura | Rótulo por matéria: "📖 Study words" / "📖 Review words" em Reading, Phonics, Spelling, vocabulário e World Language; "📖 Study" / "📖 Review" em Math, Science, Social Studies e o resto. Um par só por jogo. A conquista passou de "estudar todas as palavras" para "estudar todos os cartões". |
| 2 | 3. Passo 1, 7.3 Som, 11. Conclusão | Sem nome da criança: a IA escolhe um apelido curto ligado ao tema ("Space Explorer", "Star Chef", "Math Explorer") e usa em todo lugar do nome, inclusive na frase falada. Proibido "Player", "Kid" ou nome inventado. |
| 3 | 6.5 (nova) | **Proposta, marcada `[DIRETOR DECIDE]`:** marca num único lugar no topo do script (`const BRAND`), visível só na capa (linha pequena com a tagline) e no rodapé do menu, e opcional no `<title>`. Discreta, nunca nas questões nem nas comemorações, só texto, nunca link. |
| 4 | 6.2 Leitura, 14. Auditoria | Nenhuma palavra, número ou preço quebrado no meio a 390 px (inclui pronúncias com hífen). Duas colunas de alternativas só quando todas cabem inteiras; senão, uma coluna. Checagem nova na auditoria e nos testes. |
| 5 | 4. Variedade, 14. Auditoria | Exemplos de variedade para fluência de fatos (estratégia, contagem, dinheiro, achar o erro, fato invertido, usar um fato conhecido, ordenar produtos, problema curto). Proibido entregar dez "a × b = ?". |
| 6 | 6.1 Cores, 14. Auditoria | Dinheiro, relógio e medidas desenhados em CSS ou SVG com o valor escrito ("10¢"), sem depender da cor do emoji (🪙 é dourado; dime e nickel são prateados). |
| 7 | 5. Modo Estudar, 13. Requisitos, 14. Auditoria | Botões 🔊 escondidos até achar uma voz no idioma certo; checagem ao abrir e no evento `voiceschanged`; se nenhuma voz chegar, ficam escondidos e o jogo segue. Nos testes, dizer que a voz não foi testada quando o navegador não tem voz. A regra de voz saiu da seção 5 e ficou só na 13. |
| 8 | 12. Estrutura, 14. Auditoria | Na barra de cima, a 390 px, os cinco controles vêm primeiro; o título do jogo pode sumir no celular e voltar em telas maiores. |
| 9 | 10. Progresso, 14. Auditoria | Jogar de novo uma fase concluída é treino: não muda pontos, estrelas nem resultado, e a comemoração não repete. Refazer do Oops Notebook marca "Fixed!", não muda pontos nem estrelas e pode contar para conquista. Uma linha avisa a criança ("Practice round: just for fun!"). |
| 10 | 15. Entrega | Regra nova para jogo sem adulto na conversa (como o jogo de exemplo): sem botão nem caixa vermelha; a IA termina com o mesmo conteúdo em texto simples, pronto para a página onde o jogo é oferecido. **A página do lead magnet precisa levar esse texto** (o técnico já deixou um rascunho na seção 7 do relatório). |
| 11 | 13.1 Privacidade, 14. Auditoria | Registrado como regra: o jogo usa só fontes do sistema (arredondadas quando existirem), nunca a fonte da marca nem arquivo de fonte, mesmo a pedido. Busca por "@font-face" acrescentada aos testes. |
| 12 | 10. Chaves de armazenamento | **Proposta, marcada `[DIRETOR DECIDE]`:** manter o prefixo `revisaia_` (não aparece para o usuário e é o do jogo de exemplo). Alternativa: `wsarcade_`. |

**Correções de coerência feitas junto:** a seção 12 ainda chamava o caderno de "MISTAKE NOTEBOOK"; virou "OOPS NOTEBOOK", conforme decisão do briefing (6.2). "a Oops Notebook" virou "an Oops Notebook".

**O diretor precisa decidir:**
1. Item 3: aprovar, ajustar ou cortar a regra da marca no jogo (seção 6.5).
2. Item 12: prefixo `revisaia_` ou `wsarcade_`.
3. Item 11: só ciência. O jogo não terá a Plus Jakarta Sans. Isso vale só dentro do jogo; páginas de venda continuam com a fonte da marca.
4. Antes de publicar o prompt, apagar as duas linhas `[DIRETOR DECIDE: ...]` (estão em português e a IA do comprador não deve vê-las).

## 4. Checklist de compliance

- [x] Fala com adultos, não com crianças (o assistente fala com o adulto; regra explícita nas seções 2 e 16) · [x] Nenhum depoimento, número ou resultado inventado · [x] Nenhuma promessa acadêmica (regra explícita na seção 16; assinatura original não traduzida) · [x] Preço e condições: não se aplica, sem preço no prompt · [x] E-mail: não se aplica · [x] Nenhuma coleta de dados dentro do jogo (seção 13.1 + auditoria de privacidade)
