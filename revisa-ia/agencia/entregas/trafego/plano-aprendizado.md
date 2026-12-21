# Plano de tráfego · fase de aprendizado · Worksheet Arcade (EUA)

> Preparado pelo `trafego-pago` em 21/12/2026. Base: briefing (seções 4 e 5), `compliance-eua.md`, `opcoes-checkout-email.md` e playbook.
> **Quem sobe e publica as campanhas é o diretor.** Este plano diz o que montar, como ler os números e quando cortar ou escalar.
> Funil: `anúncio → página do jogo grátis (captura do e-mail) → página de obrigado com oferta de US$ 17 → checkout Hotmart com order bump de US$ 9 (desmarcado) → sequência de e-mail MailerLite`.
> Verba: **US$ 20 a 30 por dia, 14 dias** (este plano usa cerca de **US$ 385**). Quando: **fevereiro de 2027**.

---

## 1. Conta do funil (quanto podemos pagar por venda e por lead)

Tudo calculado em Python com a taxa publicada da Hotmart (9,9% + US$ 1,00 por venda acima de US$ 15). Valores em US$.
**As taxas de adesão ao bump, de reembolso e de conversão de lead em venda abaixo são cenários para raciocinar, não benchmarks.** Nenhuma delas veio de pesquisa de mercado. Os números reais saem desta fase.

### 1.1 Quanto sobra por venda

| Item | Valor |
|---|---|
| Venda principal | 17,00 |
| Taxa Hotmart (9,9% × 17 + 1,00) | 2,68 |
| **Líquido por venda de US$ 17** | **14,32** |
| Bump de US$ 9, cenário A: cobrado junto com o principal (uma só taxa fixa, como no comparativo de checkout) | +8,11 líquido |
| Bump de US$ 9, cenário B: cobrado como transação separada (paga de novo a taxa fixa) | +7,11 líquido |

> **A confirmar com a Hotmart (`tecnico-lancamento`):** se o order bump gera uma transação separada e qual taxa fixa se aplica a um produto de US$ 9 (a taxa publicada que usamos vale "acima de US$ 15"). Também confirmar se o imposto americano é somado ao preço ou descontado dele: aqui supomos que os US$ 17 chegam inteiros antes da taxa. Não incluímos a taxa de antecipação (0,97%, citada por uma fonte) nem custo de câmbio.

### 1.2 CPA máximo para empatar (gasto de mídia = líquido da venda)

| Adesão ao bump | Cenário A (bump junto) | Cenário B (bump separado) |
|---|---|---|
| 0% | **14,32** | 14,32 |
| 20% | **15,94** | 15,74 |
| 40% | **17,56** | 17,16 |

Com reembolso (garantia de 30 dias), no cenário A e supondo, por cautela, que a taxa da Hotmart não volta no reembolso:

| Adesão ao bump | Reembolso 5% | Reembolso 10% |
|---|---|---|
| 0% | 13,47 | 12,62 |
| 20% | 15,00 | 14,06 |
| 40% | 16,53 | 15,50 |

O CPA de empate cobre **só a mídia**. Não inclui MailerLite, domínio, horas de trabalho nem imposto de renda no Brasil.

### 1.3 CPL máximo para empatar (CPA máximo × taxa de lead → venda)

"Lead → venda" = vendas ÷ leads, somando quem compra na página de obrigado e quem compra depois pelos e-mails.

| Adesão ao bump (cenário A) | Conversão 2% | Conversão 5% | Conversão 10% |
|---|---|---|---|
| 0% | 0,29 | 0,72 | 1,43 |
| 20% | 0,32 | **0,80** | **1,59** |
| 40% | 0,35 | 0,88 | 1,76 |

No cenário B os valores caem de 1 a 4 centavos. Com 10% de reembolso, caem cerca de 12%.

### 1.4 CPC máximo (diagnóstico, não regra de corte)

CPC máximo = CPL máximo × taxa de captura da página (leads ÷ visitas). Com o CPL de trabalho de US$ 0,80:

| Captura da página | 20% | 35% | 50% |
|---|---|---|---|
| CPC máximo no link | 0,16 | 0,28 | 0,40 |

### 1.5 O que esta conta diz (leitura franca)

- **Produto de US$ 17 deixa pouca margem para mídia.** Para empatar, o lead precisa custar menos de US$ 1,60 mesmo no cenário otimista (10% de conversão) e menos de US$ 0,80 no cenário de 5%.
- **A fase de aprendizado pode fechar no prejuízo e ainda cumprir seu papel**, que é medir quatro números reais: CPL, captura da página, conversão lead → venda e adesão ao bump. Com eles, decidimos março: escalar, subir o preço para US$ 27 (que o briefing já prevê) ou ajustar a página.
- **Volume esperado com US$ 350 a 385:** no empate, cerca de 22 vendas. Em leads, de 220 (se o CPL for US$ 1,59) a mais de 1.000 (se for US$ 0,32). Amostra pequena: as taxas medidas aqui terão margem de erro grande. Tratar como direção, não como verdade.
- **MailerLite:** em quase todos os cenários a lista passa de 250 contatos na primeira semana. **Subir para o plano pago antes de ligar** (o gratuito pausa envios ao passar do limite) e checar quantos contatos o plano escolhido aceita.
- **Valores de trabalho deste plano:** CPA máximo **US$ 15,94**, CPL de referência **US$ 0,80** e teto provisório de CPL **US$ 1,60** (cenário A, bump 20%, conversões de 5% e 10%). No D7 trocamos os 5% e 10% pela conversão medida.

---

## 2. Plataforma: começar na Meta (Facebook e Instagram)

**Recomendação: 100% da verba de aprendizado na Meta.** Google e YouTube ficam para março, como teste separado.

Por que Meta primeiro (raciocínio, não dado de mercado):
1. **Verba pequena não se divide bem.** Com US$ 20 a 30 por dia, dividir entre duas plataformas deixa cada uma sem dados para aprender e para decidirmos.
2. **O produto se explica mostrando.** "A folha vira jogo" é visual: vídeo de tela e antes/depois cabem no feed e nos reels.
3. **A demanda ainda não existe como busca.** Ninguém procura "Worksheet Arcade". O Google Search pega quem já procura algo parecido. Se essas buscas existem e quanto custam, **não sabemos**: precisa ser medido no Planejador de Palavras-chave do Google antes de investir.
4. **Integração pronta:** a Hotmart tem pixel da Meta nativo no checkout (vendas e início de checkout chegam sem código extra; confirmar a API de conversões, item 9).
5. **O diretor grava vídeo**, que é o formato mais forte nos reels e stories.

**Google/YouTube em março (sugestão a validar):** uma campanha de pesquisa pequena (por exemplo, US$ 10 por dia) em termos de intenção, como jogos de tabuada ou de revisão para 3rd grade, **só se** o Planejador mostrar volume e custo por clique compatíveis com o CPC máximo do item 1.4. YouTube só com o vídeo vencedor da Meta.

---

## 3. Estrutura da campanha de captação

| Nível | Configuração |
|---|---|
| **Campanha** | Objetivo **Leads** (Cadastros), local de conversão **site**, evento de otimização **Lead**. Orçamento no **conjunto** (ABO), para controlar quanto cada hipótese recebe. Sem categoria especial de anúncio. |
| **Por que Lead e não Purchase** | A Meta diz, na central de ajuda ("About the learning phase"), que o conjunto sai da fase de aprendizado com cerca de 50 eventos de otimização em 7 dias (confirmar se o número ainda é esse). Com US$ 25 por dia e CPA perto de US$ 16, teríamos cerca de 11 vendas por semana: pouco. Com CPL de US$ 0,80 a 1,60, teríamos de 110 a 220 leads por semana. Otimizamos para Lead e medimos as vendas por fora. Reavaliar Purchase em março, se houver 50 vendas por semana. |
| **Conjuntos** | Semana 1: **1 conjunto** amplo, US$ 25/dia. Semana 2: **2 ou 3 conjuntos** (um por público), US$ 10 a 15/dia cada. Ver matriz no item 6. |
| **Posicionamentos** | Facebook e Instagram: feed, stories, reels e explorar. **Excluir Audience Network e Messenger** por precaução: queremos leads de pais que viram o anúncio inteiro (suposição a validar, não dado). Se a Meta não deixar editar posicionamentos no tipo de campanha escolhido, usar Advantage+ e acompanhar o detalhamento por posicionamento. |
| **Anúncios** | Cada anúncio leva as duas versões do mesmo criativo: feed 1080×1350 e stories/reels 1080×1920 (personalização de mídia por posicionamento). Assim, um anúncio = um ângulo. |
| **País e idioma** | Estados Unidos, todo o país. Idioma: inglês (ou sem filtro, se a Meta recomendar). |
| **Idade e público** | Adultos. Idade mínima **25** (premissa: maioria dos pais de crianças de 5 a 11 anos; não é dado, pode descer para 21 se o volume for baixo). Nunca menos de 18. **Nada de segmentar ou mirar menores.** |
| **Destino** | Página do jogo grátis em worksheetarcade.com, com UTMs (item 8). |
| **Atribuição** | Padrão da Meta (7 dias após o clique, 1 dia após a visualização). Para vendas, a **fonte da verdade é a Hotmart**, cruzada com o código do anúncio na URL. |

**Orçamento total**

| Semana | Estrutura | Por dia | Total |
|---|---|---|---|
| 1 (D1 a D7) | 1 conjunto amplo × 4 anúncios | US$ 25 | US$ 175 |
| 2 (D8 a D14) | 3 conjuntos × US$ 10 (ou 2 × US$ 12,50) | US$ 25 a 30 | US$ 175 a 210 |
| **Total** | | | **US$ 350 a 385** |

---

## 4. Públicos de teste (sempre adultos)

| Código | Hipótese | Configuração | O que queremos aprender |
|---|---|---|---|
| **AMPLO** | O criativo encontra os pais sozinho | EUA, 25+, sem interesses, público Advantage+ ligado. O ângulo do anúncio faz a seleção. | Se a Meta acha pais sozinha e a que custo. É o controle de tudo. |
| **INT-EDU** | Interesses em educação infantil e lição de casa | EUA, 25+, interesses como educação infantil, jogos educativos, lição de casa e ensino fundamental, e o dado demográfico de pais com filhos em idade escolar. **Confirmar na hora de montar** se esses interesses e o grupo "Pais" ainda existem: a Meta removeu várias opções de segmentação detalhada nos últimos anos. Se o Advantage+ estiver ligado, os interesses viram sugestão, não limite. | Se filtrar por interesse baixa o CPL ou só encarece o CPM. |
| **HOMESCHOOL** | Famílias de homeschool (público secundário do briefing) | EUA, 25+, interesse em homeschooling. **Confirmar se o interesse existe.** | Se esse nicho converte melhor (o briefing marca como "a validar"). Entra só se a semana 1 fechar com CPL até US$ 1,40; senão, fica para março. |

Regras fixas para todo público: só adultos; nada de segmentar menores nem interesses de crianças; o texto fala da situação ("homework night", "review sheet") e nunca aponta atributo da pessoa ("Is your child failing math?" é proibido).

---

## 5. Ângulos de mensagem (cada um = um anúncio na semana 1)

| Código | Ângulo | Formato principal | O que esperamos aprender |
|---|---|---|---|
| **A1-CENA** | A cena da revisão em casa: a folha de revisão na mesa, a noite antes da prova, e a virada para o jogo. Fala da situação, não da criança. | Vídeo curto com mãos, folha e celular (ou estático) | Se a dor da revisão em casa é o gancho mais forte. Confirma ou derruba a dor que o briefing pede para validar. |
| **A2-FOLHA** | "A folha da escola vira jogo": antes (worksheet de 3rd grade Math) → depois (tela do jogo). | Estático antes/depois | Se a transformação, entendida em 1 segundo, gera clique barato. Indica a força da promessa do produto. |
| **A3-PAI** | "Um pai criou isso": o diretor, em inglês com legenda, conta por que fez o jogo para a filha. Só história verdadeira. | Vídeo de fala do diretor | Se o ângulo central do briefing (de pai para pai) gera leads melhores, ou seja, se converte mais em venda, mesmo com CPL mais alto. |
| **A4-DEMO** | Demonstração: o jogo de 3rd grade Math funcionando na tela, com narração. "Play the free game." | Vídeo de tela | Se ver o jogo funcionando é o que convence. Também mede o interesse no lead magnet em si. |

Para cada ângulo: CPL (custo do lead) **e** conversão lead → venda dos leads que ele trouxe (via código do anúncio na Hotmart). Um ângulo com CPL mais caro pode ganhar se trouxer compradores.

---

## 6. Matriz de testes de 14 dias (uma variável por vez)

| Período | Variável testada | Fixo | Estrutura | Gasto mínimo antes de decidir |
|---|---|---|---|---|
| **D1 a D2** | Nenhuma: checagem técnica | Tudo | 1 campanha, 1 conjunto AMPLO, 4 anúncios | Não cortar nada por desempenho. Só conferir se Lead, InitiateCheckout e Purchase chegam e batem com MailerLite e Hotmart. |
| **D3 a D7** | **Ângulo** (A1 a A4) | Público AMPLO, oferta, página, formato duplo | Igual | Por anúncio: **US$ 5** para o corte por zero lead; **US$ 10** para julgar CPL. Por ângulo vencedor: pelo menos US$ 20 e 15 leads. |
| **D7** | Revisão semanal | | | Medir conversão lead → venda real (com o volume que tiver) e recalcular o CPL de empate. Escolher os **2 ângulos vencedores**. |
| **D8 a D14** | **Público** (AMPLO × INT-EDU × HOMESCHOOL) | Os mesmos 2 anúncios vencedores em todos os conjuntos | 3 conjuntos de US$ 10 (ou 2 de US$ 12,50 se o HOMESCHOOL ficar de fora) | Por conjunto: **US$ 40** (cerca de 2,5 vezes o CPA máximo de 15,94) antes de julgar por venda; **US$ 15** antes de julgar por CPL. |
| **D14** | Revisão final | | | Relatório: CPL, captura, conversão lead → venda, adesão ao bump, CPA e ROAS por ângulo e por público. Recomendação para março. |

Observações:
- Na semana 1, a Meta distribui o gasto entre os 4 anúncios de forma desigual. Isso já é um sinal. Se um anúncio passar do D4 com menos de US$ 3 gastos, ele não foi testado de verdade. Se ainda for um ângulo importante (por exemplo, A3-PAI), duplicamos esse anúncio num conjunto próprio de US$ 5 por dia por 3 dias, sem mudar mais nada.
- Não editar anúncio ativo (texto, imagem, URL): edição significativa reinicia o aprendizado, segundo a própria Meta. Mudou algo, vira `v02` e entra como anúncio novo.
- Criativo novo só entra na semana 2 se algum dos vencedores cansar (CTR caindo 3 dias seguidos e frequência subindo). Entra como substituto, não como teste extra.

---

## 7. Regras de corte e escala (derivadas da conta do item 1)

Valores de trabalho: **CPA máximo US$ 15,94 · CPL de referência US$ 0,80 · teto provisório de CPL US$ 1,60.** Depois do D7, trocar pelos valores recalculados com a conversão real (`CPL de empate = 15,94 × conversão medida`).

### Anúncio (semanas 1 e 2)

| Situação | Ação | Motivo |
|---|---|---|
| Gasto ≥ US$ 5 e **0 leads** | **Cortar** | US$ 5 são cerca de 3 vezes o teto de CPL. Nem no cenário otimista isso empata. |
| Gasto ≥ US$ 10 e **CPL > US$ 1,60** | **Cortar** | Acima do empate mesmo com 10% de conversão. |
| Gasto ≥ US$ 10 e CPL entre US$ 0,80 e 1,60 | **Manter** e esperar o dado de venda | Empata se a conversão ficar entre 5% e 10%. |
| Gasto ≥ US$ 10, **CPL ≤ US$ 0,80** e ≥ 10 leads | **Candidato a vencedor** | Empata com 5% de conversão. |
| Leads do anúncio com conversão bem abaixo da média depois de 30 ou mais leads | Rebaixar mesmo com CPL bom | Lead barato que não compra não paga a conta. |

### Conjunto e campanha (por venda)

| Situação | Ação |
|---|---|
| Gasto ≥ US$ 40 e **0 vendas** | Cortar o conjunto (ou, na semana 1, revisar a página de obrigado e o checkout antes de culpar o anúncio) |
| Gasto ≥ US$ 40 e **CPA > US$ 24** (1,5 vez o máximo) | Cortar |
| CPA entre US$ 15,94 e US$ 24 | Manter até o D14. O e-mail ainda pode trazer vendas atrasadas |
| **CPA ≤ US$ 15,94** com ≥ 5 vendas | Vencedor. Candidato à escala em março |

### Escala (só depois do D14)

- **Condição:** CPA da campanha ≤ US$ 15,94 (ou o novo máximo recalculado) nos últimos 7 dias, com pelo menos 10 vendas na Hotmart.
- **Como:** subir o orçamento do conjunto vencedor aos poucos. Sugestão de trabalho: até 20 a 30% a cada 3 ou 4 dias. É prática comum para não reiniciar o aprendizado, **não é benchmark**: validar com os nossos números.
- **Se o CPA ficar entre o máximo e 1,5 vez o máximo:** não escalar. Primeiro testar o preço de US$ 27 (pelos cálculos, o líquido sobe para cerca de US$ 23,33 sem bump) ou melhorar a página de obrigado.
- **Remarketing** (quem viu a página de obrigado e não comprou): só a partir de março, com público mínimo formado.

---

## 8. Padrão de nomes

Formato: `MARCA_PAÍS_FUNÇÃO_...`, maiúsculas, partes separadas por `_` e palavras dentro de uma parte por `-`. Sem espaços nem acentos.

| Nível | Padrão | Exemplo |
|---|---|---|
| Campanha | `WA_US_<função>_<otimização>_<orçamento>_<AAMM>` | `WA_US_CAPT_LEAD_ABO_2702` |
| Conjunto | `WA_US_CAPT_<público>_<idade>_<posicionamento>_v<nn>` | `WA_US_CAPT_AMPLO_25+_FBIG_v01` |
| Anúncio | `WA_US_CAPT_<ângulo>_<mídia>_<formato>_v<nn>` | `WA_US_CAPT_A3-PAI_VID_4x5-9x16_v01` |

- Funções: `CAPT` (captação), `RMKT` (remarketing), `VEND` (venda direta, futuro).
- Públicos: `AMPLO`, `INT-EDU`, `HOMESCHOOL`.
- Ângulos: `A1-CENA`, `A2-FOLHA`, `A3-PAI`, `A4-DEMO`. Novos ângulos continuam a numeração (`A5-...`).
- Mídia: `EST` (estático), `VID` (vídeo), `CAR` (carrossel).
- `v<nn>`: qualquer mudança no anúncio vira uma versão nova; nunca editar o `v01` no ar.
- Os arquivos de criativo usam o mesmo código: `A3-PAI_v01-1080x1350.png`.

**UTMs (colar no campo "Parâmetros de URL" do anúncio):**
`utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}`

Para a venda chegar até o anúncio na Hotmart, a página precisa repassar o código do anúncio para o link do checkout. A Hotmart usa os parâmetros `src` e `sck` nos relatórios de origem; **confirmar com o `tecnico-lancamento`** como repassar `utm_content` para `sck`.

---

## 9. Pré-requisitos técnicos antes de ligar

**D** = diretor · **T** = `tecnico-lancamento` · Nenhum agente pede ou guarda senha ou token: acesso por convite de parceiro ou de usuário no Gerenciador de Negócios.

| # | Item | Dono | Observação |
|---|---|---|---|
| 1 | Comprar **worksheetarcade.com** (depois das checagens de USPTO e @) | D | Pendente no status |
| 2 | Páginas no ar: jogo grátis, obrigado com oferta, termos, privacidade, reembolso | T | Pixel e analytics **só nas páginas para adultos**. **Nada de pixel, analytics ou formulário dentro do arquivo do jogo** (COPPA). Se o jogo abrir dentro da página, ele não pode carregar o pixel. |
| 3 | Página do Facebook e Instagram @worksheetarcade | D | Os anúncios saem em nome deles |
| 4 | Portfólio empresarial (Gerenciador de Negócios) e **conta de anúncios nova em USD**, com fuso dos EUA (por exemplo, Eastern) | D | Moeda e fuso não mudam depois de criados. Conta em USD evita confusão com os valores da Hotmart. |
| 5 | Forma de pagamento: cartão internacional na conta de anúncios | D | Em cartão brasileiro há IOF sobre o gasto em dólar: confirmar o custo com o contador. |
| 6 | Verificar o domínio no Gerenciador de Negócios (registro TXT no DNS) | D cria a verificação · T coloca o registro | |
| 7 | Criar o **pixel (conjunto de dados)** e dar acesso ao técnico como parceiro ou usuário | D | |
| 8 | Instalar o pixel: **PageView** em todas as páginas; **Lead** no envio do formulário (ou na carga da página de obrigado, uma vez só por pessoa) | T | O Lead precisa disparar só com e-mail confirmado pelo formulário, não em recarga. |
| 9 | **API de conversões**: Lead via servidor (ou via Gateway da Meta ou integração) com `event_id` igual ao do pixel para desduplicar | T | Se atrasar, ligar só com o pixel e somar a API na semana 1. |
| 10 | Hotmart: produto US$ 17, bump US$ 9 **desmarcado**, garantia de 30 dias, ID do pixel na configuração de pixel da Hotmart (**InitiateCheckout** e **Purchase**); confirmar se a Hotmart envia pela API de conversões | D configura · T confere | Confirmar também o item 1.1: o bump é transação separada? |
| 11 | Configuração de eventos prioritários na Meta, se ainda for exigida | T | Confirmar na hora de montar |
| 12 | Repassar UTM para `sck`/`src` no link do checkout | T | Item 8 |
| 13 | MailerLite no **plano pago** antes de ligar, formulário integrado, e-mail de entrega do jogo testado, rodapé com endereço postal | D (plano e endereço) · T (integração) | Endereço postal ainda [A DEFINIR] |
| 14 | Compra de teste de ponta a ponta (com e sem bump) e reembolso de teste | T | Conferir se Purchase aparece no Gerenciador de Eventos com o valor certo |
| 15 | Copy dos anúncios aprovado (`copywriter-eua`) e criativos aprovados (`criativos`) | D aprova | Ver `pedido-criativos.md` |
| 16 | Política de privacidade cobrindo pixel e cookies nas páginas | Copy + validação jurídica | Lei estadual de privacidade (Califórnia e outras): validar com advogado, conforme o compliance |

---

## 10. Rotina

### Diária (D1 a D14), de manhã, olhando o dia anterior

**O diretor exporta e cola** (ou salva no CSV `acompanhamento-aprendizado.csv`):
1. **Gerenciador de Anúncios**, nível de anúncio, detalhado por dia: nome da campanha, do conjunto e do anúncio, valor gasto (USD), impressões, alcance, frequência, cliques no link, visualizações da página de destino, leads.
2. **Hotmart**: vendas do dia com `sck`/origem, se teve bump, valor e reembolsos.
3. **MailerLite**: novos inscritos do dia (para conferir com os leads da Meta).

**O `trafego-pago` devolve:**
- Tabela por anúncio e por conjunto: CPM, CTR, CPC, captura da página, CPL, CPA e ROAS (bruto e líquido), do dia e acumulados.
- Para cada anúncio: **cortar, manter ou escalar**, com a regra do item 7 que justifica.
- Alerta de rastreamento: se os leads da Meta e os inscritos do MailerLite diferirem mais de 20%, ou se uma venda da Hotmart não aparecer como Purchase.
- Até 3 ações para o diretor fazer no Gerenciador, nesta ordem.

### Semanal (D7 e D14)

- **D7:** conversão lead → venda medida, adesão ao bump, CPL de empate recalculado, 2 ângulos vencedores, estrutura da semana 2 (com ou sem HOMESCHOOL) e pedido de reposição de criativos, se preciso.
- **D14:** relatório para o `estrategista-lancamento` com tudo acima por ângulo e por público, e a recomendação para março (escalar, subir para US$ 27, mexer na página ou testar o Google).

### Fórmulas da planilha (o CSV traz as colunas vazias; o cálculo é feito aqui ou na planilha)

| Coluna | Fórmula |
|---|---|
| CPM | gasto ÷ impressões × 1000 |
| CTR (link) | cliques no link ÷ impressões |
| CPC (link) | gasto ÷ cliques no link |
| Taxa de captura | leads ÷ visualizações da página de destino |
| CPL | gasto ÷ leads |
| Conversão lead → venda | vendas ÷ leads (acumulado; vendas pelo `sck` do anúncio) |
| Adesão ao bump | vendas com bump ÷ vendas |
| Receita bruta | 17 × vendas + 9 × vendas com bump |
| Receita líquida | receita bruta − (9,9% × receita bruta + 1,00 × vendas) − reembolsos (cenário A; ajustar se o bump for transação separada) |
| CPA | gasto ÷ vendas |
| ROAS bruto | receita bruta ÷ gasto |
| ROAS líquido | receita líquida ÷ gasto (**1,0 = empate**) |

Divisão por zero fica em branco. Datas no formato AAAA-MM-DD e valores com ponto decimal, para a planilha não confundir.
