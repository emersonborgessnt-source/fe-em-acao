# Guia de configuração · checkout do Worksheet Arcade na Hotmart

> Para o diretor. Checklist em ordem, do cadastro ao teste de compra.
> Montado **sem acesso à Hotmart**: os nomes de menus e campos são descrições, não cópias da tela. Onde está escrito `[CONFIRMAR NA HOTMART]`, confira na tela ou com o suporte antes de seguir.
> Textos para colar: `entregas/checkout/textos-checkout-en.md`. Imagens: `entregas/checkout/imagens/`.
> Nenhuma senha, token ou "hottok" vai para arquivo do repositório. Chaves ficam só dentro da Hotmart, do MailerLite e da ferramenta de integração.

**Legenda:** `[ ]` a fazer · **D** diretor · **T** técnico confere · `[A DEFINIR]` decisão do diretor · `[CONFIRMAR NA HOTMART]` nome de campo, menu, limite ou comportamento não verificado

---

## 0. Antes de abrir a Hotmart (pré-requisitos)

Sem estes itens o produto não vai ao ar, ou vai com buracos.

- [ ] **D** Conta de produtor na Hotmart criada, com **verificação de identidade** concluída `[CONFIRMAR NA HOTMART: documentos pedidos]`
- [ ] **D** **Dados fiscais** (CPF ou CNPJ) e **conta bancária** para recebimento cadastrados. Perguntar ao contador se vale vender como pessoa física ou jurídica e como declarar a receita em dólar
- [ ] **D** Confirmar se o recebimento de vendas internacionais cai em real ou em dólar, o prazo de liberação (uma fonte fala em 15 dias) e o custo de antecipação (0,97% segundo uma fonte) `[CONFIRMAR NA HOTMART]`
- [ ] **D** E-mail de suporte criado (ex.: `support@worksheetarcade.com`) `[A DEFINIR]`
- [ ] **D** Domínio `worksheetarcade.com` comprado (depende das checagens do nome)
- [ ] **D** Decisões que entram no cadastro:
  - [ ] Lista final de entregáveis do produto principal `[DELIVERABLES]`
  - [ ] Conteúdo final do Subject Prompt Pack (status: "a fazer" pelo `copywriter-eua`)
  - [ ] Garantia do bump: 30 dias, reembolso separado do principal (recomendado) `[A DEFINIR]`
  - [ ] Caminho do reembolso: o comprador pede pela Hotmart, por e-mail para nós, ou os dois `[A DEFINIR]` (Terms, seção 8; macro 10)
  - [ ] Forma de entrega: área de membros ou arquivo/link (ver item 6) `[A DEFINIR]`
  - [ ] Requisito de IA final, depois do teste nas três IAs `[AI REQUIREMENT]`
- [ ] **T** URLs que precisam existir (podem começar como marcador, mas precisam estar no ar antes da aprovação do produto e do QA):

| Página | URL sugerida | Situação |
|---|---|---|
| Página de vendas | `https://worksheetarcade.com/[URL]` | Copy em andamento (`entregas/copy/pagina-vendas.md`) |
| Obrigado do comprador | `https://worksheetarcade.com/[URL]` (ex.: `/welcome`) | A construir com o texto da seção 4 de `textos-checkout-en.md` |
| Terms of Use | `https://worksheetarcade.com/[URL]` (ex.: `/terms`) | Rascunho em `entregas/legal/` |
| Privacy Policy | `https://worksheetarcade.com/[URL]` (ex.: `/privacy`) | Em andamento em `entregas/legal/` |
| Refund Policy | `https://worksheetarcade.com/[URL]` (ex.: `/refund`, ou âncora na seção 8 dos Terms) | Dentro dos Terms (seção 8) |

---

## 1. Produto principal

- [ ] **D** Cadastrar novo produto `[CONFIRMAR NA HOTMART: caminho do menu]`
- [ ] **Tipo:** produto digital. Formato: "área de membros"/"curso online" se a entrega for pela área de membros; "arquivo"/"e-book" se for download `[CONFIRMAR NA HOTMART: opções de formato]`. Ver item 6 antes de escolher, porque o formato pode não mudar depois `[CONFIRMAR NA HOTMART]`
- [ ] **Nome:** `Worksheet Arcade` (texto 1.1)
- [ ] **Descrição curta:** texto 1.2
- [ ] **Descrição longa:** texto 1.3
- [ ] **Idioma do produto:** inglês `[CONFIRMAR NA HOTMART: se o idioma do produto define o idioma do checkout e dos e-mails]`
- [ ] **Moeda: USD.** Preço definido em dólar, não convertido de real `[CONFIRMAR NA HOTMART: onde escolher a moeda base e se ela muda depois]`. Se a Hotmart só aceitar preço base em real com conversão, **parar e avisar**: o comprador veria um valor que muda com o câmbio, e toda a copy diz "$17"
- [ ] **Preço:** US$ 17,00
- [ ] **Cobrança:** pagamento único. Não é assinatura
- [ ] **Parcelamento:** desligado, ou só 1x `[CONFIRMAR NA HOTMART]`. Parcelar US$ 17 não faz sentido e confunde o "pay once"
- [ ] **Garantia:** 30 dias `[CONFIRMAR NA HOTMART: limites aceitos e se conta da data da compra]`
- [ ] **Categoria:** Educação (Education) `[CONFIRMAR NA HOTMART: nome da categoria]`. Subcategoria, se houver: família/pais ou ensino fundamental `[CONFIRMAR NA HOTMART]`
- [ ] **Página de vendas (URL):** `https://worksheetarcade.com/[URL]` como marcador até a página existir. A Hotmart pode revisar a página antes de liberar a venda `[CONFIRMAR NA HOTMART]`
- [ ] **E-mail de suporte do produto:** `[SUPPORT EMAIL]`
- [ ] **Imagem do produto:** `imagens/capa-produto-600x600.png` `[CONFIRMAR NA HOTMART: tamanho e formato]`
- [ ] **Afiliados:** desligado no primeiro ciclo `[A DEFINIR]`. Se ligar no futuro, afiliado precisa divulgar a comissão (FTC) e não pode usar depoimento inventado
- [ ] **Anotar** o código do produto e o código da oferta (aparecem no link do checkout) em lugar seguro. Não são segredo, mas vão para o `CONFIG.checkoutUrl` das páginas

---

## 2. Produto do bump (Subject Prompt Pack)

O bump na Hotmart costuma ser um **segundo produto** que aparece no checkout do primeiro `[CONFIRMAR NA HOTMART]`.

- [ ] **D** Cadastrar o segundo produto, mesmo tipo do principal
- [ ] **Nome:** `Subject Prompt Pack` (texto 2.1)
- [ ] **Descrição curta e longa:** textos 2.2 e 2.3
- [ ] **Idioma:** inglês · **Moeda:** USD · **Preço:** US$ 9,00 · pagamento único
- [ ] **Garantia:** 30 dias (se o diretor aprovar a recomendação)
- [ ] **Imagem:** `imagens/capa-bump-600x600.png` `[CONFIRMAR NA HOTMART: tamanho]`
- [ ] **Página de vendas:** a mesma do principal (`[URL]`), se o campo for obrigatório
- [ ] **Venda avulsa:** decidir se o pacote pode ser comprado sozinho. Recomendação: **não**, porque ele não funciona sem o principal `[CONFIRMAR NA HOTMART: como esconder um produto que só existe como bump]`

---

## 3. Order bump no checkout do principal

- [ ] **D** Na oferta do produto principal, adicionar o Subject Prompt Pack como order bump `[CONFIRMAR NA HOTMART: caminho do menu]`
- [ ] **Título e texto da caixa:** textos 2.4 (versão longa ou curta, conforme o limite de caracteres)
- [ ] **Imagem do bump**, se houver campo: `imagens/capa-bump-600x600.png`
- [ ] **Caixa DESMARCADA por padrão.** Conferir que não existe opção "já vir selecionado" ligada `[CONFIRMAR NA HOTMART]`
- [ ] Preço do bump visível na caixa: "$9"
- [ ] **Não usar** contador, selo de "oferta única", "only today" ou destaque piscando, mesmo que a Hotmart ofereça
- [ ] Perguntar ao suporte: o bump vira **transação separada**, com taxa fixa própria? Muda a conta do `trafego-pago` (cenários A e B no `plano-aprendizado.md`)

---

## 4. Checkout

### 4.1 Idioma e campos

- [ ] **Idioma do checkout:** inglês `[CONFIRMAR NA HOTMART: se é por produto, por oferta ou detectado pelo navegador do comprador]`
- [ ] **Campos mínimos.** Pedir só o necessário:
  - Obrigatórios esperados: nome, e-mail, confirmação de e-mail
  - País e CEP (ZIP) podem ser exigidos para o cálculo do sales tax americano `[CONFIRMAR NA HOTMART]`
  - **Desligar** telefone, endereço completo e documento, se a Hotmart permitir para produto digital `[CONFIRMAR NA HOTMART]`
  - Nenhum campo sobre a criança. Nenhuma pergunta extra
- [ ] Nenhum checkbox de marketing pré-marcado. Se a Hotmart mostrar um aceite de comunicação, ele não pode vir marcado

### 4.2 Pagamento para os EUA

- [ ] **Cartão de crédito e débito:** ligado
- [ ] **PayPal:** ligar se disponível para o produto `[CONFIRMAR NA HOTMART]`
- [ ] **Apple Pay e Google Pay:** ligar se disponíveis. Ajudam muito no celular, onde vem a maior parte do tráfego da Meta `[CONFIRMAR NA HOTMART]`
- [ ] Métodos só brasileiros (Pix, boleto) não aparecem para o comprador americano, ou ficam desligados `[CONFIRMAR NA HOTMART]`
- [ ] **Sales tax:** confirmar que a Hotmart calcula, recolhe e **mostra o imposto antes do botão de pagar**. A copy promete isso ("Sales tax, if any, is shown before you pay")

### 4.3 Aparência

- [ ] **Cores** `[CONFIRMAR NA HOTMART: quais elementos aceitam cor]`:
  - Fundo ou cabeçalho: `#080B16` (ou `#111B36` se o fundo escuro inteiro não for possível)
  - Botão de pagar e destaques: `#FFAD55`, com texto `#080B16`
  - Detalhes e links: `#526EFF`
  - Se o checkout for claro (fundo branco), manter o branco e usar só o laranja no botão. Melhor um checkout claro e legível do que um escuro com contraste ruim
- [ ] **Banner do topo:** `imagens/checkout-topo-1200x300.png` (desktop) e `imagens/checkout-topo-mobile-750x300.png` (celular) `[CONFIRMAR NA HOTMART: tamanhos e se há banner separado para celular]`. Se a Hotmart pedir outro tamanho, avisar o técnico: o HTML de cada imagem muda de tamanho pelo nome do arquivo
- [ ] **Texto de garantia:** texto 3.1 (ou o selo padrão da Hotmart com 30 dias, se ele já mostrar o prazo certo)
- [ ] **Texto de segurança e preço:** texto 3.2
- [ ] **Lembrete do requisito de IA**, se houver campo de texto livre: texto 3.3
- [ ] **Desligar widgets de prova social automática** ("X pessoas compraram", notificações de compra, contador de visitantes, cronômetro) `[CONFIRMAR NA HOTMART: nomes dos widgets]`. Não temos depoimentos nem números, e a FTC trata escassez e prova social falsas como engano
- [ ] **Não usar depoimentos** no checkout até existirem depoimentos reais autorizados

### 4.4 Links legais

- [ ] Terms of Use, Privacy Policy e Refund Policy com link no checkout `[CONFIRMAR NA HOTMART: se há campo para links do produtor; senão, colocar no texto livre ou na descrição]`
- [ ] Contato: `[SUPPORT EMAIL]`
- [ ] Os termos e a política de privacidade da própria Hotmart também aparecem; conferir se não contradizem os nossos (Terms, PART 3.4)

---

## 5. Página de obrigado

- [ ] **D** Configurar o redirecionamento após compra aprovada para `https://worksheetarcade.com/[URL]` `[CONFIRMAR NA HOTMART: campo "página de obrigado" ou "URL de redirecionamento", por produto ou por oferta]`
- [ ] Verificar se a Hotmart acrescenta parâmetros na URL (ex.: código da transação, e-mail) `[CONFIRMAR NA HOTMART]`. **A nossa página não deve exibir nem guardar e-mail vindo da URL**, nem mandar esses parâmetros para o pixel
- [ ] Na nossa página de obrigado: só **PageView** do pixel. O **Purchase vem da Hotmart** (item 7), para não contar a venda duas vezes
- [ ] Texto da página: seção 4 de `textos-checkout-en.md`
- [ ] Se a compra ficar "pendente" (ex.: análise antifraude), conferir para onde o comprador vai `[CONFIRMAR NA HOTMART]`

---

## 6. Entrega do produto `[A DEFINIR]`

### Opção A · Área de membros da Hotmart (recomendada)

- Prós: acesso automático após a compra, revogado automaticamente no reembolso `[CONFIRMAR NA HOTMART]`; bump pode liberar uma seção a mais; o comprador tem um lugar fixo para voltar.
- Contras: mais um login para o pai; interface pode não estar toda em inglês `[CONFIRMAR NA HOTMART]`.
- [ ] Criar a área de membros em inglês, com capa `imagens/area-membros-capa-1280x720.png` `[CONFIRMAR NA HOTMART: tamanho]`
- [ ] Estrutura sugerida: "Step 1 · Start here" (guia de configuração), "Step 2 · The builder" (prompt mestre, com botão de copiar ou arquivo .txt/.pdf para baixar), "Step 3 · Before you hand it over" (conferir o jogo), "Help" (problemas comuns, link de suporte)
- [ ] Seção "Subject Prompt Pack" liberada **só** para quem comprou o bump `[CONFIRMAR NA HOTMART: se o bump libera módulo na mesma área ou se precisa de área própria]`

### Opção B · Arquivo ou link

- Prós: simples, sem login.
- Contras: o arquivo pode ser repassado; o acesso não é cortado no reembolso; atualizar o produto exige mandar arquivo novo.
- [ ] Subir o arquivo do produto e o do bump como entregáveis de cada produto `[CONFIRMAR NA HOTMART: tipos e tamanho máximo de arquivo]`

### Nos dois casos

- [ ] **E-mail de compra da Hotmart em inglês.** Conferir se o idioma segue o produto ou o comprador, e se dá para editar assunto e corpo `[CONFIRMAR NA HOTMART]`. Se der, colar a seção 5 de `textos-checkout-en.md`
- [ ] Preencher `[ACCESS DELIVERY]`, `[ACCESS LINK]` e `[BUMP DELIVERY]` nos textos do checkout e nas macros 12 e 13 do suporte, com o caminho real

---

## 7. Pixel da Meta no checkout

Pixel só nas páginas para adultos e no checkout. **Nunca dentro do jogo** (COPPA).

- [ ] **D** Criar o pixel (conjunto de dados) na Meta e anotar o ID. Até existir: `[PIXEL ID]`
- [ ] **D** Na Hotmart, configurar o pixel da Meta no produto principal `[CONFIRMAR NA HOTMART: caminho, por produto ou por oferta]`
- [ ] Eventos na Hotmart: **InitiateCheckout** (ao abrir o checkout) e **Purchase** (só em compra aprovada), com valor e moeda USD `[CONFIRMAR NA HOTMART: opções de evento e se envia o valor com o bump]`
- [ ] Pergunta ao suporte: a Hotmart envia o Purchase também pela **API de conversões** da Meta? Se sim, onde se cola o token (o token fica só na Hotmart)
- [ ] Divisão dos eventos, para não contar duas vezes:

| Evento | Onde dispara | Quem |
|---|---|---|
| PageView | todas as nossas páginas | nossas páginas |
| Lead | envio do formulário do jogo grátis, uma vez por pessoa | nossas páginas |
| InitiateCheckout | ao abrir o checkout | **Hotmart** (as nossas páginas **não** disparam) |
| Purchase | compra aprovada | **Hotmart** (a nossa página de obrigado **não** dispara) |

- [ ] Confirmar se a Meta exige verificar o domínio `pay.hotmart.com` ou só o nosso domínio para usar os eventos de compra `[CONFIRMAR NA HOTMART]`

---

## 8. Integração com o MailerLite

Objetivo: quando alguém compra, **sair da sequência pós-captura** (não receber mais e-mail vendendo o que já comprou) e **receber o e-mail de acesso**. No reembolso, tirar da lista de compradores.

### 8.1 Opções de ligação

- [ ] Verificar se a Hotmart tem **integração nativa com o MailerLite** `[CONFIRMAR NA HOTMART]`
- [ ] Se não tiver: **webhook (postback) da Hotmart → Zapier ou Make → MailerLite**. O MailerLite gratuito não recebe webhook direto; a ferramenta do meio traduz o evento. Custo: plano gratuito do Zapier/Make pode bastar no início `[CONFIRMAR limites]`
- [ ] A chave da API do MailerLite e o token de verificação da Hotmart ficam **só** dentro do Zapier/Make. Nunca em arquivo, e-mail ou chat

### 8.2 Grupos e tags `[A DEFINIR]`

Nomes sugeridos (no MailerLite, "grupo" faz o papel de tag):

| Grupo | Quem entra |
|---|---|
| `[A DEFINIR: ex. leads-jogo-gratis]` | quem baixou o jogo grátis (já existe na automação de captura) |
| `[A DEFINIR: ex. buyer-worksheet-arcade]` | compra aprovada do principal |
| `[A DEFINIR: ex. buyer-prompt-pack]` | compra aprovada do bump |
| `[A DEFINIR: ex. refunded]` | reembolso ou chargeback |

### 8.3 Regras (especificação para montar)

| # | Gatilho (Hotmart) | Ação no MailerLite | Observação |
|---|---|---|---|
| 1 | Compra aprovada do principal `[CONFIRMAR NA HOTMART: nome do evento, ex. PURCHASE_APPROVED]` | Criar ou atualizar o assinante pelo e-mail; adicionar ao grupo de comprador | A automação pós-captura precisa ter **condição de saída**: "se entrar no grupo de comprador, sai". Combinar com quem monta `sequencia-pos-captura.md` |
| 2 | Compra aprovada com bump | Adicionar também ao grupo do bump | Para o e-mail de acesso mostrar o parágrafo do bump |
| 3 | Entrada no grupo de comprador | Disparar o e-mail de acesso (seção 5 de `textos-checkout-en.md`), atraso zero | Conta como uma das 3 automações do plano gratuito |
| 4 | Reembolso ou chargeback `[CONFIRMAR NA HOTMART: nomes dos eventos]` | Remover do grupo de comprador; adicionar a `refunded` | Não voltar para a sequência de venda. Sem e-mail automático de "por que pediu reembolso?" (macro 10: sem perguntas) |

- [ ] **Consentimento:** o comprador vira assinante pelo e-mail da compra. Confirmar na Privacy Policy que isso está descrito e que ele pode se descadastrar. Se o comprador não era lead antes, só mandar e-mails de acesso e de produto, não sequência de venda
- [ ] O e-mail do comprador chega à Hotmart pelo checkout. Confirmar quais dados a Hotmart repassa (nome, e-mail, país) e mandar ao MailerLite **só nome e e-mail**

---

## 9. Link do checkout nas páginas (UTMs)

- [ ] **T** Formato esperado do link: `https://pay.hotmart.com/[CÓDIGO]?off=[OFERTA]` `[CONFIRMAR NA HOTMART]`. Vai para `CONFIG.checkoutUrl` em cada página que tem botão de compra
- [ ] **T** A Hotmart registra a origem pelos parâmetros `src` e `sck` `[CONFIRMAR NA HOTMART: limite de caracteres e se também guarda utm_*]`. Mapeamento proposto:

| Parâmetro da Hotmart | Valor | Exemplo |
|---|---|---|
| `src` | `utm_source` | `meta`, `mailerlite`, `organic` |
| `sck` | `utm_content` (nome do anúncio) ou o ID do e-mail | `WA_US_CAPT_A3-PAI_VID_4x5-9x16_v01` |
| `utm_*` | repassados como vieram | todos |

- [ ] **T** O funil passa por duas ou três páginas (jogo grátis → obrigado → vendas). As UTMs da primeira visita precisam ser **guardadas no navegador** (sessionStorage ou cookie próprio) e lidas no clique do botão. O `checkoutHref()` atual da landing só repassa os parâmetros **da URL da página atual**, e não cria `src`/`sck`. Ajuste a fazer nas páginas (fora desta entrega, para não mexer nos arquivos em andamento):

```js
// No clique do botão de checkout, depois de ler as UTMs guardadas:
if (utm.utm_source)  u.searchParams.set('src', utm.utm_source);
if (utm.utm_content) u.searchParams.set('sck', utm.utm_content);
```

- [ ] Nos e-mails do MailerLite, o link do checkout leva `utm_source=mailerlite&utm_medium=email&utm_content=[ID DO E-MAIL]`, e a página repassa como acima
- [ ] Opcional: preencher o e-mail no checkout pela URL (`email=`) `[CONFIRMAR NA HOTMART]`. **Recomendação: não usar** no primeiro ciclo, para não colocar e-mail em URL e em logs

---

## 10. QA · teste de compra antes de ir ao ar

Fazer com um cartão real de outra pessoa ou de outro e-mail (a Hotmart pode bloquear a compra do próprio produto pelo produtor) `[CONFIRMAR NA HOTMART: se há modo de teste ou cartão de teste]`. Cada compra teste custa a taxa; perguntar se a taxa volta no reembolso.
Rodar em **celular (iPhone e Android) e computador**. Guardar prints em `entregas/checkout/qa/` (sem número de cartão).

### 10.1 Antes de comprar

- [ ] Link do checkout abre a partir das três páginas (jogo grátis/obrigado, vendas, e-mail)
- [ ] URL do checkout chega com `src`, `sck` e `utm_*` (copiar a URL da barra)
- [ ] Checkout em **inglês**, preço **$17.00 USD**, sem parcelamento
- [ ] Bump aparece, com $9, e **desmarcado**
- [ ] Banner, cores e textos de garantia e segurança certos; nada cortado no celular
- [ ] Sem contador, sem "X pessoas compraram", sem depoimento
- [ ] Links de Terms, Privacy e Refund abrem a página certa
- [ ] Campos pedidos: só os mínimos
- [ ] Ao digitar um CEP americano, o **sales tax aparece antes do botão de pagar** (testar um estado que cobra imposto sobre produto digital e um que não cobra) `[CONFIRMAR quais estados]`
- [ ] Meta (Gerenciador de Eventos, Testar eventos): **InitiateCheckout** aparece uma vez

### 10.2 Compra 1 · só o principal

- [ ] Pagamento aprovado
- [ ] Redireciona para a nossa página de obrigado (`[URL]`), sem e-mail na tela vindo da URL
- [ ] **Purchase** aparece **uma vez** na Meta, com valor 17 e moeda USD
- [ ] E-mail de compra da Hotmart chega em **inglês**, em quanto tempo, e em qual pasta (Principal, Promoções, Spam)
- [ ] Acesso funciona pelo link do e-mail (área de membros ou arquivo)
- [ ] Seção do bump **não** aparece para quem não comprou o bump
- [ ] MailerLite: assinante entrou no grupo de comprador, **saiu da sequência pós-captura** e recebeu o e-mail de acesso
- [ ] Relatório de vendas da Hotmart mostra `src` e `sck` da compra

### 10.3 Compra 2 · principal com bump

- [ ] Total $26 (mais imposto, se houver) mostrado antes de pagar
- [ ] Purchase na Meta com valor 26 (ou dois eventos, 17 e 9; anotar como vem) `[CONFIRMAR NA HOTMART]`
- [ ] Uma cobrança ou duas no extrato do cartão? Anotar para o `trafego-pago`
- [ ] Bump liberado no lugar certo; macro 13 do suporte atualizada
- [ ] MailerLite: grupo do bump preenchido; e-mail de acesso mostra o parágrafo do bump

### 10.4 Reembolso

- [ ] Pedir o reembolso da compra 2 pelo caminho do comprador na Hotmart, e o da compra 1 pelo painel do produtor (testa os dois caminhos)
- [ ] Testar o reembolso **só do bump**, se a Hotmart permitir `[CONFIRMAR NA HOTMART]`
- [ ] Prazo até o estorno aparecer no cartão (anotar para a macro 10)
- [ ] Acesso à área de membros é cortado após o reembolso (opção A)
- [ ] MailerLite: saiu do grupo de comprador, entrou em `refunded`, não voltou à sequência de venda
- [ ] Meta: conferir se a Hotmart manda algum evento no reembolso (não deve mandar Purchase de novo)
- [ ] Preencher `[REFUND STEPS]` nas macros do suporte com o caminho testado

### 10.5 Resultado

- [ ] Anotar em `entregas/checkout/qa/` o que passou, o que falhou e o que não foi testado, com data, aparelho e navegador
- [ ] Qualquer falha em bump marcado, preço errado, imposto escondido ou Purchase duplicado **bloqueia** a ida ao ar

---

## 11. Perguntas para o suporte da Hotmart

1. Produto com **preço base em USD**: é possível? Onde se escolhe? O comprador americano vê exatamente $17.00?
2. A Hotmart atua como **Merchant of Record** para compradores dos EUA, calcula o **sales tax** por estado e mostra antes de pagar? Quem aparece no recibo e na fatura do cartão?
3. O **order bump** gera uma transação separada? Qual taxa se aplica a um produto de US$ 9 (a taxa publicada fala em "acima de US$ 15")? A taxa fixa atual é US$ 1,00?
4. O bump pode ser **reembolsado separado** do principal? O bump pode ter garantia própria?
5. Como garantir que o bump venha **desmarcado** e que não haja widgets de prova social ou cronômetro ligados por padrão?
6. Quais **métodos de pagamento** ficam disponíveis para compradores dos EUA (cartão, PayPal, Apple Pay, Google Pay)?
7. **Campos obrigatórios** do checkout para produto digital vendido nos EUA. Dá para tirar telefone e endereço?
8. O **idioma** do checkout, da área de membros e do e-mail de compra segue o produto ou o comprador? O e-mail de compra pode ser editado?
9. **Página de obrigado externa:** onde se configura? Quais parâmetros a Hotmart acrescenta à URL?
10. **Pixel da Meta:** quais eventos a Hotmart dispara, com que valor (principal + bump), e se envia também pela API de conversões.
11. **Webhook/postback:** nomes dos eventos de compra aprovada, reembolso e chargeback; integração nativa com o MailerLite existe?
12. Parâmetros **`src` e `sck`**: limite de caracteres; a Hotmart guarda também `utm_*`?
13. **Recebimento:** moeda, prazo de liberação de vendas internacionais e custo de antecipação.
14. **Compra de teste:** existe modo de teste? O produtor pode comprar o próprio produto? A taxa volta no reembolso?
15. **Área de membros:** a interface está em inglês? Um bump pode liberar um módulo na mesma área? O acesso é cortado no reembolso?
16. **Tamanhos de imagem:** capa do produto, banner do checkout (desktop e celular), imagem do bump, capa da área de membros.
17. **Aprovação do produto:** a Hotmart revisa a página de vendas antes de liberar? Quanto tempo leva? Há regras para produto voltado a pais de crianças?

---

## 12. Riscos

| Risco | Efeito | O que fazer |
|---|---|---|
| Preço só em real, convertido | Comprador vê valor diferente de $17; copy fica errada | Pergunta 1 antes de cadastrar. Se não houver USD base, avisar o estrategista |
| Imposto não aparece antes do pagamento | Contradiz a copy e o compliance | Testar no QA 10.1; ajustar a frase 3.2 se preciso |
| Bump como transação separada | Taxa fixa a mais por venda com bump | Pergunta 3; atualizar o plano de tráfego |
| Bump marcado por padrão ou widgets de prova social ligados | Reclamação, chargeback, problema com a FTC | Conferir no QA; bloqueia a ida ao ar |
| Purchase duplicado (Hotmart + nossa página) | Meta otimiza com dado errado e o CPA medido cai artificialmente | Purchase só pela Hotmart (item 7) |
| UTMs perdidas entre páginas | Venda sem anúncio de origem; corte de anúncios às cegas | Guardar UTMs no navegador e montar `src`/`sck` (item 9) |
| Comprador continua na sequência de venda | E-mails vendendo o que já comprou; descadastros | Condição de saída na automação (item 8) |
| Retenção de saque de vendas internacionais | Caixa apertado na fase de aprendizado | Pergunta 13; contar com o prazo no plano de verba |
| Produto ainda sem entregáveis finais | Não dá para cadastrar a entrega nem testar | Fechar `[DELIVERABLES]` e o pacote do bump antes do QA |
| Aprovação do produto demorar | Atrasa fevereiro de 2027 | Cadastrar cedo, com a página de vendas no ar |
| Arquivo/link (opção B) | Repasse do produto; acesso continua após reembolso | Preferir área de membros |

---

## Checklist de compliance

- [x] Fala com adultos (checkout para o comprador adulto; nenhum campo sobre a criança)
- [x] Nenhum depoimento, número ou resultado inventado (widgets de prova social desligados)
- [x] Nenhuma promessa acadêmica
- [x] Preço, garantia e condições claros antes do pagamento; bump **desmarcado**; imposto mostrado antes de pagar (a confirmar no QA)
- [x] E-mail com descadastro e endereço postal (e-mail de acesso pelo MailerLite)
- [x] Pixel só no checkout e nas páginas para adultos; nada dentro do jogo
- [x] Nenhuma chave ou token em arquivo
