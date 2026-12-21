# Página de upsell · Worksheet Arcade · RASCUNHO PARA APROVAÇÃO

> Autor: `copywriter-eua` · Data: 21/12/2026 · Versão 1
> **Nada aqui está decidido.** O diretor aprovou só o produto principal (US$ 17) e o order bump (US$ 9, pacote de prompts por matéria). A oferta de upsell, o nome, o preço, o conteúdo e a garantia abaixo são **propostas**.
> Onde entra no funil: `checkout Hotmart (principal + bump opcional) → **página de upsell (esta)** → página de obrigado da compra`.
> Base: briefing (seções 1, 4, 5, 6.1, 8), `compliance-eua.md`, `opcoes-checkout-email.md`, `pesquisa-publico-eua.md`, `opcoes-ia-comprador.md`, `pagina-obrigado.md`, `master-prompt-en-v1.md`, `plano-aprendizado.md`.

---

## 1. Opções de oferta

### Regra que usei para filtrar

O upsell só aparece **depois** do pagamento. Então ele não pode:
- vender de novo o que o principal já promete (o criador de jogos, "quantos jogos quiser");
- repetir o formato do bump (mais prompts), para o comprador não pensar "eu não acabei de comprar isso?";
- cobrar pelo que faz o principal funcionar (guia de configuração, passo a passo no iPhone). Isso é obrigação do principal e da garantia;
- contrariar o pilar 3 ("pay once"): nada de assinatura.

E o ponto mais fraco da oferta principal, segundo `opcoes-ia-comprador.md`, é o **atrito da IA**: conta, plano de US$ 20, plano gratuito que para no meio. Um upsell que entrega valor **sem esse atrito** complementa o principal em vez de competir com ele.

---

### Opção A · Ready-to-Play Pack (pacote de jogos prontos por série) · **RECOMENDADA**

**O que é.** Um pacote de jogos já feitos e conferidos por nós, do K ao 5th grade, sobre temas comuns de cada série. O pai baixa, abre e entrega. Não precisa de IA, nem de folha, nem de configuração.
Posição na mensagem: **o "plano B" das noites sem folha ou sem tempo**. O principal continua sendo o produto ("the way their teacher teaches it"); o pacote é o reserva.

**O que precisa ser produzido (estimativa, não medida):**

| Item | Quem | Esforço estimado |
|---|---|---|
| Lista de temas por série (2 jogos por série, 2 a 3 temas cada; sem repetir o jogo grátis de 3rd grade Math) | `copywriter-eua` + diretor aprova | 2 a 3 h |
| Gerar os jogos com o `master-prompt-en-v1.md`, sem nome de criança (apelido padrão da seção 11 do prompt) | Diretor (já vai fazer o teste das IAs) | MVP de 12 jogos: cerca de 1 a 2 h por jogo, ou seja, **12 a 24 h** |
| Conferência humana de **todas** as questões e cartões de estudo (agora o autor somos nós, não a IA do comprador) | Diretor ou um revisor adulto de confiança | cerca de 30 a 45 min por jogo: **6 a 9 h** |
| QA técnico: abre em computador, Android e iPhone; nenhuma chamada de rede (fontes, CDN, analytics); 🔊 no K e no 1st grade | `tecnico-lancamento`, reaproveitando `entregas/produto/qa/` | cerca de 30 min por jogo: **6 h** |
| Página de upsell, e-mail de entrega, item nos termos de uso | `copywriter-eua` (esta página) + agente do jurídico | 2 a 3 h |
| **Total do MVP** | | **cerca de 28 a 45 h**, a maior parte do diretor |

**Preço sugerido:** **US$ 19** no teste (acima do bump de US$ 9, perto do principal de US$ 17, sem assustar logo depois de uma compra pequena). Testar US$ 27 depois, se a adesão aguentar.

**Por que combina com o público:**
- Responde à objeção mais forte da compra ("e se a IA não colaborar hoje?") sem prometer nada sobre a IA.
- Bate com o ritmo real: tem semana em que a folha chega, tem noite em que não chega nada ou não dá tempo de montar.
- Serve a família com mais de um filho em séries diferentes, porque cobre K–5.
- Mantém os pilares 3 e 5: um arquivo, pagamento único, sem loja, sem login, sem internet.

**Riscos:**
- **Pilar 2 enfraquece se o pacote for vendido como "igual à escola".** Os jogos são de temas comuns da série, não da folha da professora. A copy diz isso com todas as letras (bloco "An honest note").
- **Promessa:** não dizer "aligned to Common Core / state standards", "everything your 3rd grader needs" nem "test prep". Só "common topics for each grade".
- **Responsabilidade pelo conteúdo muda.** Nos jogos do criador, quem escreve é a IA do comprador (termos, seção 7). No pacote, **quem escreve somos nós**. Um erro de conta ou de spelling é erro nosso. Por isso a conferência humana de cada questão é obrigatória e os termos de uso precisam de um item novo (pedido ao agente do jurídico, não editei o arquivo).
- **COPPA:** risco baixo se os jogos seguirem a regra atual. Nenhum nome de criança dentro, nenhum formulário, nenhum pixel, nenhuma chamada de rede (inclusive Google Fonts e bibliotecas externas). O QA precisa checar isso arquivo por arquivo. O progresso continua no `localStorage`.
- **Escopo:** "K–5" com só 2 jogos por série pode parecer pouco. O número final entra em `[DELIVERABLES]` e só vai para a página depois de pronto.
- **Esforço do diretor:** 20 a 35 h dele, na mesma época de montar o funil. Pode atrasar o resto. Mitigação: o funil pode ir ao ar **sem upsell** e ganhar o upsell depois (ver seção 4).

---

### Opção B · Print & Play Pack (versões de papel da mesma folha)

**O que é.** Prompts que pegam a mesma folha da escola e geram versões **para imprimir**: bingo, jogo de tabuleiro simples, cartões de estudo. Responde à culpa com tela que a pesquisa encontrou ("screen time guilt").

**O que precisaria ser produzido:** 3 a 4 prompts novos (`copywriter-eua`, 6 a 10 h), teste nas três IAs (diretor, 3 a 5 h), guia de impressão (2 h). **Total: cerca de 11 a 17 h.**

**Preço sugerido:** US$ 12.

**Por que combina:** a objeção "mais tela, não" é real (pesquisa, seção 4). Dá ao pai uma noite sem tela com o mesmo conteúdo.

**Riscos:**
- **Aumenta o atrito da IA em vez de reduzir.** É mais uma coisa para o pai fazer na IA.
- **Mesmo formato do bump** (prompts). Confunde com o pacote de US$ 9 que a pessoa pode ter acabado de comprar.
- Não sabemos se as IAs geram material de impressão bonito e estável. Precisa de teste antes de prometer.
- **Taxa abaixo de US$ 15:** a taxa publicada (9,9% + US$ 1,00) vale "acima de US$ 15". A taxa para US$ 12 não está confirmada `[CONFIRMAR NA HOTMART]`.
- COPPA: nada novo. Papel não coleta dados.

---

### Opção C · Tutor & Teacher License (licença para usar com alunos)

**O que é.** Amplia a licença doméstica (termos, seção 10) para um professor ou tutor usar o criador com os próprios alunos. Talvez com um guia curto para turma.

**O que precisaria ser produzido:** texto de licença (agente do jurídico + advogado), guia de uso com alunos (`copywriter-eua`, 3 h). **Esforço baixo: cerca de 5 a 8 h**, mais a revisão jurídica.

**Preço sugerido:** US$ 27.

**Por que combina:** tutores e professores estão no público secundário, e muitos compradores podem ser os dois (pai e professor).

**Riscos:**
- **Encaixe fraco com quem compra hoje.** O anúncio mira pais. A pesquisa recomenda **não** mirar professores no 1º ciclo. Adesão provavelmente baixa.
- **Privacidade de alunos:** um professor colocando material com nomes de alunos numa IA entra em regras da escola (FERPA e políticas do distrito) e no contexto escolar da COPPA. Precisa de advogado antes.
- Depende de uma decisão ainda aberta nos termos (opção A ou B da seção 10). Se o diretor escolher a opção B (professor pode usar com os próprios alunos), esta oferta perde o sentido.
- Melhor como produto separado, mais tarde, vendido para tutores ou via afiliados.

---

### Descartadas (para registro)

- **Jogo feito por nós a partir da folha do cliente (done-for-you).** A folha, com o nome da criança, passaria pelos nossos servidores e e-mails. Isso quebra o "privado por padrão" e abre exigências de COPPA. Também não escala.
- **Assinatura com jogos novos todo mês.** Contraria o pilar 3 ("pay once") e a desconfiança de assinatura que a pesquisa mostrou.
- **Curso em vídeo de configuração ou "kit de solução de problemas".** Isso é o que faz o principal funcionar. Cobrar por isso parece "pague para funcionar" e enfraquece a garantia. Deve vir no principal.

---

### Recomendação

**Opção A, Ready-to-Play Pack, a US$ 19, com MVP de 12 jogos (2 por série, K–5).**

Por quê:
1. É a única das três que **reduz** o atrito da IA, que é o ponto fraco da oferta principal.
2. Não canibaliza: o principal faz jogo **da folha da professora**; o bump dá **prompts por matéria**; o pacote dá **jogos prontos de temas comuns**. Três coisas diferentes, e a copy deixa isso claro.
3. Formato idêntico ao que já existe e já passou por QA (um arquivo HTML offline). O risco técnico é conhecido.
4. Risco de COPPA baixo, desde que o QA de rede seja feito em cada arquivo.

Condição: só ligar quando os 12 jogos estiverem conferidos por um humano. Se isso atrasar o funil, o funil vai ao ar sem upsell.

---

## 2. Conta: quanto o upsell muda a receita por comprador

> **TUDO ABAIXO É HIPÓTESE.** As taxas de adesão ao upsell (5%, 10%, 15%) **não são benchmark de mercado**. Foram escolhidas só para raciocinar. A adesão real sai da operação.
> Taxa Hotmart: **9,9% + US$ 1,00** por venda acima de US$ 15. Supõe que o upsell de um clique é **uma transação separada** e paga de novo a taxa fixa `[CONFIRMAR NA HOTMART]`. Sem imposto, câmbio ou antecipação.
> Ponto de partida: CPA máximo de trabalho do `plano-aprendizado.md` = **US$ 15,94** (principal US$ 14,32 líquido + bump com 20% de adesão, cenário A).

### 2.1 Líquido por venda do upsell

| Preço | Taxa Hotmart | Líquido por venda |
|---|---|---|
| US$ 19 | 1,88 + 1,00 = **2,88** | **16,12** |
| US$ 27 | 2,67 + 1,00 = **3,67** | **23,33** |

### 2.2 Efeito na receita líquida por comprador e no CPA máximo (empate só de mídia)

Receita líquida por comprador = 15,94 + (adesão ao upsell × líquido do upsell). Como o empate é "gasto de mídia = líquido", esse número **é** o novo CPA máximo.

| Adesão ao upsell (HIPÓTESE) | US$ 19: + por comprador | **CPA máximo** | US$ 27: + por comprador | **CPA máximo** |
|---|---|---|---|---|
| 0% (sem upsell) | 0 | 15,94 | 0 | 15,94 |
| 5% | +0,81 | **16,75** | +1,17 | **17,11** |
| 10% | +1,61 | **17,55** | +2,33 | **18,27** |
| 15% | +2,42 | **18,36** | +3,50 | **19,44** |

Com 10% de reembolso no upsell (taxa da Hotmart não volta, por cautela): o líquido de cada venda de US$ 19 cai para 14,22 (19 × 0,9 − 2,88). Com 10% de adesão, o CPA máximo fica em **17,36** em vez de 17,55.

### 2.3 O que isso significa na prática

- **CPL máximo** (com 5% de conversão lead → venda, como no plano de tráfego): de **US$ 0,80** sem upsell para **US$ 0,84 a 0,92** com o upsell de US$ 19 (5% a 15% de adesão).
- Com US$ 19 e 10% de adesão, o upsell soma cerca de **10%** ao CPA máximo. Ajuda, mas **não resolve** a margem apertada do produto de US$ 17. Quem resolve é a conversão da página e o teste de US$ 27 no principal.
- O upsell aparece **depois** do pagamento. Ele **não mexe** na conversão lead → venda nem nos testes de anúncio. Pode entrar a qualquer momento da fase de aprendizado sem atrapalhar a leitura dos ângulos.
- Riscos que a conta não pega: o upsell pode aumentar o pedido de reembolso do principal (arrependimento depois de duas cobranças seguidas) e o volume de suporte. Medir os dois.

Fórmula para a planilha: `líquido do upsell = preço − (0,099 × preço + 1,00)` · `CPA máximo novo = CPA máximo atual + adesão × líquido do upsell`.

---

## 3. Copy da página de upsell (Opção A)

> IA fora dos títulos. Nenhum depoimento, número de cliente ou resultado. Sem contador e sem "só agora". Um botão de aceitar e um link de recusar sem culpa.
> Marcadores: `[DELIVERABLES]`, `[PRICE]`, `[GUARANTEE]` e `[CONFIRM]` são decisões do diretor ou dependem da Hotmart.

---

### PART 1 · THE PAGE IN ENGLISH

**Top bar:** Worksheet Arcade · by Revisa

**Small status line (top, green check):** ✓ Order confirmed. Your access details are on the way to your inbox. [CONFIRM: exact delivery path, e.g., Hotmart email + purchase area]

---

#### BLOCK 1 · Confirmation

# You're in. One quick thing before you go.

Your Worksheet Arcade builder is ready. Nothing on this page changes that.

Before you go, here's one optional add-on. Read it, or skip it. Either way is fine.

---

#### BLOCK 2 · The offer

## For the nights there's no worksheet.

Some weeks the study guide comes home on Tuesday. Some nights the backpack comes home empty. And some nights it's 7:45, and you have ten minutes, not twenty.

For those nights, there's the **Ready-to-Play Pack**: games already built and checked by us, for every grade from K–5. Download one, open it, hand it over.

Nothing to set up. No worksheet to snap. No AI account needed to play.

---

#### BLOCK 3 · What's inside

**What you get:**
- [DELIVERABLES: e.g., 12 ready-to-play games, 2 for each grade from Kindergarten to 5th grade]
- Common topics for each grade, like [TOPICS: e.g., "sight words" for Kindergarten, "telling time" for 2nd grade, "fractions" for 4th grade. Final list after the director approves it]
- Every game works like the ones you'll build: Study mode, levels, sounds, celebrations, and the Oops Notebook
- Read-aloud buttons in every Kindergarten and 1st grade game
- One file per game. Opens on a phone, tablet, or computer. [IPHONE: same note as the rest of the funnel, after the real-device test]
- No login. No ads. No in-game store. The games don't connect to the internet.

**An honest note:** these games cover common topics for each grade. They're not built from your child's worksheet, so they won't always match the way their teacher teaches it. That's what your builder is for. Think of the pack as the backup for nights with nothing to build from.

---

#### BLOCK 4 · Price and guarantee

**One payment: [PRICE: $19, proposed].** Charged once, to the card you just used. No subscription. [CONFIRM: how Hotmart shows sales tax on a one-click upsell, e.g., "Sales tax, if any, is shown before you confirm."]

**[GUARANTEE: proposed] 30-day money-back guarantee on the pack.** It's separate from your main purchase. If the pack isn't right for your family, email us within 30 days and we'll refund it. No questions asked. Your builder stays yours.

---

#### BLOCK 5 · Buttons

**Button (Hotmart one-click):** Yes, add the Ready-to-Play Pack: [PRICE] → [HOTMART ONE-CLICK WIDGET]

Small text under the button: One click adds it to your order, using the same payment. [CONFIRM: true only if Hotmart charges the saved card without re-entering details for this payment method]

**Decline link (plain text, clearly visible, same color contrast as body text):** No thanks, take me to my purchase. → [BUYER THANK-YOU URL]

---

#### FOOTER

Worksheet Arcade by Revisa · Their schoolwork. Their game.
[Terms of Use] · [Privacy Policy] · [Refund Policy] · Contact: [SUPPORT EMAIL]
© [YEAR] [COMPANY LEGAL NAME]. [POSTAL ADDRESS]

---

#### Headline options for testing (BLOCK 2 headline only; the H1 stays fixed)

| | Headline | Note |
|---|---|---|
| **A (recommended)** | For the nights there's no worksheet. | The weekly-rhythm scene from the research. |
| B | Some nights, you just need a game that's ready. | Leads with the time problem. |
| C | Ready to play tonight. Every grade, K–5. | Most direct. Use only if the final pack really covers every grade. |

---
---

### PART 2 · TRADUÇÃO PARA O DIRETOR (PT-BR)

**Barra do topo:** Worksheet Arcade · by Revisa

**Linha de status (topo, check verde):** ✓ Pedido confirmado. Os dados de acesso estão indo para o seu e-mail. [CONFIRMAR: caminho exato da entrega, ex.: e-mail da Hotmart + área de compras]

#### BLOCO 1 · Confirmação

# Pronto, você está dentro. Só uma coisa rápida antes de ir.

O seu criador de jogos Worksheet Arcade está pronto. Nada nesta página muda isso.

Antes de ir, aqui vai um complemento opcional. Leia ou pule. Tanto faz, os dois estão certos.

#### BLOCO 2 · A oferta

## Para as noites em que não tem folha.

Tem semana em que o roteiro de estudo chega na terça. Tem noite em que a mochila volta vazia. E tem noite em que já são 19h45 e você tem dez minutos, não vinte.

Para essas noites, existe o **Ready-to-Play Pack**: jogos já prontos e conferidos por nós, para todas as séries do K ao 5th grade. Baixe um, abra e entregue para a criança.

Nada para configurar. Nenhuma folha para fotografar. Não precisa de conta de IA para jogar.

#### BLOCO 3 · O que vem

**O que você recebe:**
- [ENTREGÁVEIS: ex., 12 jogos prontos, 2 para cada série do Kindergarten ao 5th grade]
- Temas comuns de cada série, como [TEMAS: ex., "sight words" no Kindergarten, "ver as horas" no 2nd grade, "frações" no 4th grade. Lista final depois da aprovação do diretor]
- Todo jogo funciona como os que você vai criar: modo Estudar, fases, sons, comemorações e Oops Notebook
- Botões de leitura em voz alta em todos os jogos de Kindergarten e 1st grade
- Um arquivo por jogo. Abre no celular, no tablet ou no computador. [IPHONE: mesma nota do resto do funil, depois do teste em aparelho real]
- Sem login. Sem anúncios. Sem loja dentro do jogo. Os jogos não se conectam à internet.

**Um aviso honesto:** estes jogos cobrem temas comuns de cada série. Eles não são feitos a partir da folha do seu filho, então nem sempre vão seguir o jeito que a professora ensina. Para isso existe o seu criador. Pense no pacote como o reserva para as noites em que não tem nada para transformar.

#### BLOCO 4 · Preço e garantia

**Pagamento único: [PREÇO: US$ 19, proposto].** Cobrado uma vez, no cartão que você acabou de usar. Sem assinatura. [CONFIRMAR: como a Hotmart mostra o imposto sobre venda no upsell de um clique]

**[GARANTIA: proposta] Garantia de 30 dias no pacote.** Ela é separada da compra principal. Se o pacote não servir para a sua família, mande um e-mail em até 30 dias e devolvemos o dinheiro. Sem perguntas. O seu criador continua sendo seu.

#### BLOCO 5 · Botões

**Botão (um clique da Hotmart):** Sim, adicionar o Ready-to-Play Pack: [PREÇO] → [WIDGET DE UM CLIQUE DA HOTMART]

Texto pequeno abaixo do botão: um clique adiciona ao seu pedido, com o mesmo pagamento. [CONFIRMAR: só é verdade se a Hotmart cobrar o cartão salvo sem pedir os dados de novo para essa forma de pagamento]

**Link de recusa (texto simples, bem visível, mesmo contraste do texto):** Não, obrigado. Me leve para a minha compra. → [URL DO OBRIGADO DA COMPRA]

#### RODAPÉ
Worksheet Arcade by Revisa · Their schoolwork. Their game. · [Termos] · [Privacidade] · [Reembolso] · Contato: [E-MAIL DE SUPORTE] · © [ANO] [RAZÃO SOCIAL]. [ENDEREÇO POSTAL]

#### Variações de título para teste (só o título do BLOCO 2; o H1 fica fixo)

| | Título | Nota |
|---|---|---|
| **A (recomendado)** | Para as noites em que não tem folha. | A cena do ritmo semanal da pesquisa. |
| B | Tem noite em que você só precisa de um jogo pronto. | Começa pelo problema do tempo. |
| C | Pronto para jogar hoje. Todas as séries, K–5. | O mais direto. Só usar se o pacote final cobrir mesmo todas as séries. |

---

## 4. Notas técnicas (Hotmart)

> Escrito a partir do que se sabe publicamente sobre a Hotmart. **Tudo o que está marcado precisa ser conferido pelo `tecnico-lancamento` na conta real**, com compra de teste.

**Como a Hotmart faz o upsell de um clique** `[CONFIRMAR NA HOTMART]`
- A Hotmart tem uma ferramenta de **funil de vendas / upsell de um clique**: depois do pagamento aprovado, o comprador é levado para uma página de oferta, e um botão (widget ou script gerado pela Hotmart) cobra o segundo produto **sem pedir os dados do cartão de novo**. `[CONFIRMAR: nome atual da ferramenta e onde gerar o código do botão]`
- O upsell é cadastrado como **produto separado** na Hotmart (Ready-to-Play Pack, US$ 19), com garantia própria. `[CONFIRMAR: se gera transação e taxa fixa separadas, como supõe a conta da seção 2]`
- O um clique costuma funcionar **só com cartão de crédito**. Para PayPal, Google Pay, Apple Pay ou outros meios, o botão pode abrir um checkout normal. `[CONFIRMAR NA HOTMART quais meios aceitam um clique para compradores dos EUA]`. Se não for um clique para todos, ajustar o texto "One click adds it... using the same payment".
- **Imposto (Merchant of Record):** confirmar se a Hotmart calcula e **mostra** o imposto do upsell antes da confirmação. O compliance exige preço final claro antes do pagamento. `[CONFIRMAR NA HOTMART]`
- **Pixel:** a página de upsell é para adultos, então pode ter pixel (PageView). Confirmar se a Hotmart dispara **Purchase** separado para o upsell e com qual valor, para o ROAS não duplicar nem sumir. `[CONFIRMAR NA HOTMART]`
- **Os jogos do pacote nunca levam pixel, analytics, formulário ou chamada de rede** (COPPA). Isso é do QA dos arquivos, não da página.

**Para onde vai cada pessoa**

| Ação | Destino |
|---|---|
| Comprou o principal (com ou sem bump) | Página de upsell (esta). URL: `[UPSELL URL]`, por exemplo `worksheetarcade.com/one-more-thing`. Configurar como redirecionamento pós-compra do produto principal. `[CONFIRMAR NA HOTMART onde se configura]` |
| Aceitou o upsell | Página de obrigado da compra, versão "com pacote": acesso ao criador + acesso ao pacote. `[BUYER THANK-YOU URL ?pack=yes]` |
| Recusou | Página de obrigado da compra, versão padrão: acesso ao criador. `[BUYER THANK-YOU URL]`. **Sem downsell e sem segunda oferta.** |
| Pagamento do upsell recusado pelo cartão | Mesma página de obrigado padrão, com uma linha: "Your builder is ready. The add-on wasn't charged." `[CONFIRMAR comportamento da Hotmart]` |
| Comprou por PIX/boleto ou meio sem um clique | `[CONFIRMAR]`: talvez não veja o upsell ou veja o checkout normal |

**Atenção:** a **página de obrigado da compra** ainda não existe. A `pagina-obrigado.md` atual é a do **lead** (jogo grátis). Falta escrever a página pós-compra (acesso ao criador, onde fica o bump, onde fica o pacote). Sugiro pedir ao `copywriter-eua` depois da aprovação desta oferta.

**E-mail de entrega do upsell**

`[EMAIL ENTREGA UPSELL: escrever depois da aprovação da oferta]`
- Disparo: compra aprovada do Ready-to-Play Pack (Hotmart → MailerLite, pela integração ou webhook `[CONFIRMAR]`), além do e-mail automático da própria Hotmart.
- Assunto sem "AI" e sem exagero. Conteúdo mínimo: onde baixar `[PACK DELIVERY]`, como abrir (mesmos passos do jogo grátis, com `[IPHONE STEPS]`), lembrete de que os jogos não se conectam à internet, o "aviso honesto" (temas comuns, não a folha da professora), garantia de 30 dias do pacote e contato de suporte.
- Rodapé CAN-SPAM: descadastro e `[POSTAL ADDRESS]`. Observação: e-mail de entrega é transacional, mas, se carregar oferta, vira marketing. Manter **sem oferta**.
- Suporte: acrescentar em `entregas/suporte/macros.md` uma macro "comprei o pacote e não achei", no mesmo modelo da macro do bump (não editei o arquivo).

---

## 5. Decisões para o diretor

1. **Ter ou não upsell no 1º ciclo.** Alternativa válida: funil sem upsell em fevereiro e upsell a partir do D14 (ele não contamina os testes de anúncio).
2. **Qual oferta:** A (Ready-to-Play Pack, recomendada), B (Print & Play) ou C (licença para tutores e professores).
3. **Nome:** "Ready-to-Play Pack" ou outro.
4. **Preço:** US$ 19 (proposto) ou US$ 27.
5. **Escopo do MVP:** 12 jogos (2 por série, K–5) ou outro número. A lista de temas por série volta para aprovação.
6. **Quem confere as questões** de cada jogo antes de entrar no pacote (obrigatório, porque o autor passa a ser a Revisa).
7. **Garantia do pacote:** 30 dias, separada do principal (proposto), e se o reembolso do principal reembolsa o pacote junto.
8. **Downsell:** recomendo **não ter**. Uma oferta e acabou.
9. **Disponibilidade depois:** o pacote será vendido também por e-mail ou só nesta página? A página não diz nada sobre isso, para não criar escassez. Se for vendido depois, o preço tem que ser o mesmo.
10. **Termos de uso:** pedir ao agente do jurídico um item sobre o pacote (o que é, que os jogos são nossos, licença doméstica, que não usamos "aligned to standards"). Não editei os termos.
11. **Confirmações na Hotmart** (técnico): um clique por meio de pagamento, transação e taxa separadas, imposto exibido, Purchase do pixel, redirecionamento pós-compra.

---

## CHECKLIST DE COMPLIANCE

- [x] Fala com adultos, não com crianças · [x] Nenhum depoimento, número de cliente ou resultado inventado (adesões da seção 2 marcadas como HIPÓTESE, fora da copy) · [x] Nenhuma promessa acadêmica ("common topics for each grade", sem "aligned to standards", sem notas, com aviso honesto de que não segue a folha da professora) · [x] Preço e condições claros antes da compra (pagamento único, cobrança no mesmo cartão, garantia separada; imposto e um clique em `[CONFIRM]`) · [x] Sem escassez falsa nem contador; recusa respeitosa e sem culpa · [x] IA fora dos títulos (só no corpo: "No AI account needed to play") · [x] E-mail de entrega com descadastro e endereço (marcador) · [x] Nenhuma coleta de dados dentro do jogo (QA de rede obrigatório em cada arquivo do pacote; nenhum nome de criança dentro)
