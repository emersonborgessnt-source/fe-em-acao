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

## 4. Checklist de compliance

- [x] Fala com adultos, não com crianças (o assistente fala com o adulto; regra explícita nas seções 2 e 16) · [x] Nenhum depoimento, número ou resultado inventado · [x] Nenhuma promessa acadêmica (regra explícita na seção 16; assinatura original não traduzida) · [x] Preço e condições: não se aplica, sem preço no prompt · [x] E-mail: não se aplica · [x] Nenhuma coleta de dados dentro do jogo (seção 13.1 + auditoria de privacidade)
