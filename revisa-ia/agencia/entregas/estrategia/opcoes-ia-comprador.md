# Qual IA o comprador usa · opções

> Pesquisa de 21/12/2026. As fontes são, na maioria, blogs de terceiros que discordam entre si; as páginas oficiais da OpenAI, do Google e da Anthropic não foram consultadas diretamente.
> **Nada aqui substitui o teste prático descrito no fim.**
> Aviso de transparência: este comparativo foi montado pelo Claude, que é um dos produtos avaliados.

## O que o nosso prompt exige da IA

| Exigência | Por quê |
|---|---|
| Ler a foto da folha | O pai fotografa a folha da escola |
| Receber um prompt longo | O prompt mestre em inglês tem cerca de 5.400 palavras |
| **Gerar uma resposta muito longa de uma vez** | O jogo da Manu tem cerca de 100 KB de HTML. É o ponto mais arriscado em planos gratuitos |
| Permitir baixar o arquivo ou abrir o jogo | O pai precisa entregar o jogo para a criança |

## As três opções principais

Plano pago de entrada: cerca de **US$ 20 por mês** nas três (ChatGPT Plus US$ 20, Claude Pro US$ 20, Google AI Pro US$ 19,99), segundo comparativos de dezembro de 2026.

| | ChatGPT (OpenAI) | Gemini (Google) | Claude (Anthropic) |
|---|---|---|---|
| Plano gratuito | Texto ilimitado, mas **3 uploads de arquivo por dia** | Uma fonte cita janela de contexto de 32 mil tokens no gratuito (1 milhão no Pro). Se for verdade, prompt + jogo podem não caber | Limites a cada 5 horas e por semana; jogo longo consome boa parte |
| Ver o jogo funcionando dentro da IA | Canvas: não confirmei se está no gratuito | Canvas, disponível para todos, segundo as fontes | Artifacts |
| Link para compartilhar o jogo | Não confirmado | Link público g.co/gemini/share; abre no navegador, não no app; quem tem o link pode ver e alterar os dados | Fontes divergem sobre o gratuito; no Pro, sim |
| Mais popular entre pais nos EUA | Provavelmente a mais conhecida | Já vem no Android e no Google | Menos conhecida do grande público |

## Três caminhos de produto

**A · "Funciona com a IA que você já usa" (recomendado para o primeiro ciclo)**
O comprador escolhe entre ChatGPT, Gemini e Claude. A página de vendas diz, **antes do pagamento**, algo como: *"Works with ChatGPT, Gemini or Claude. A paid plan (about $20/month) gives the most reliable results. Free plans may stop before the game is finished."*
- ✅ Não depende de uma única empresa; o pai usa o que já tem.
- ⚠️ Suporte e tutoriais para três ferramentas.
- ⚠️ "Talvez você precise de um plano de US$ 20" é uma objeção forte para um produto de US$ 17. A copy precisa tratar isso com honestidade.

**B · Uma IA recomendada, outras como alternativa**
Igual ao A, mas com um caminho principal, um tutorial em vídeo e suporte focados numa ferramenta. A escolha sai do teste prático.
- ✅ Onboarding mais simples, menos suporte.
- ⚠️ Fica dependente das mudanças de plano e preço de uma empresa.

**C · Gerador próprio (versão futura)**
O pai envia a foto num site nosso, e o jogo é gerado por uma IA via API, paga por nós.
- ✅ O comprador não precisa de conta em IA nenhuma. Some a objeção.
- ⚠️ Desenvolvimento maior, custo por jogo gerado, e a folha (que pode ter o nome da criança) passa pelos nossos servidores, o que aumenta as exigências de privacidade (COPPA).
- Faz sentido depois que o funil provar que vende.

## Recomendação

1. **Caminho A no primeiro ciclo**, com o aviso de requisitos claro antes do pagamento.
2. **Antes de fechar a copy, fazer o teste prático abaixo.** Ele decide qual IA vira a principal (caminho B) e se o plano gratuito serve.
3. Pedir ao `copywriter-eua` uma **regra de geração em partes** no prompt mestre: se a IA não conseguir entregar o jogo inteiro numa resposta, ela divide em partes numeradas e explica como juntar. Isso reduz o risco nos planos gratuitos.
4. Avaliar o caminho C depois das primeiras vendas.

## Teste prático (o diretor faz; cerca de 1 a 2 horas)

Para cada IA (ChatGPT, Gemini, Claude), no plano gratuito e, se possível, no pago:
1. Colar o `master-prompt-en-v1.md` e enviar a folha de exemplo de 3rd grade Math.
2. Anotar: terminou o jogo inteiro numa resposta? Quantas mensagens precisou? O jogo abriu sem erro? Quantas fases e questões vieram? Deu para baixar o arquivo? Deu para abrir no iPhone e no Android? Quanto tempo levou?
3. Guardar cada jogo gerado em `entregas/produto/teste-ias/` para o técnico rodar o QA.

## Fontes

- ChatGPT: https://onehuman.io/tools/chatgpt · https://slimsnap.ai/blog/chatgpt-image-limit · https://aibusinessweekly.net/p/chatgpt-upload-limit
- Gemini: https://fastero.com/blog/gemini-canvas · https://better-design.com/blog/gemini-canvas · https://useshareable.com/blog/how-to-share-a-gemini-page
- Claude: https://www.ssdnodes.com/learn/claude-free-tier-limits · https://www.shareduo.com/blog/share-claude-artifact-without-account · https://www.hostus.io/guides/share-claude-artifact
- Preços: https://blog.memoryplugin.com/chatgpt-plus-vs-claude-pro-vs-google-ai-pro/ · https://dev.to/aistackguide/chatgpt-plus-vs-claude-pro-vs-google-ai-pro-2026-what-each-20-plan-includes-3ckp · https://digialps.com/ai-plan-prices-chatgpt-claude-gemini-december-2026/
