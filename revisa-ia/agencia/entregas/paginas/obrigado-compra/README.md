# Página de obrigado da COMPRA · Worksheet Arcade (rascunho)

Arquivo único: `index.html` (HTML, CSS e JS juntos), com o texto em inglês de `entregas/copy/pagina-obrigado-compra.md` (só a página; o e-mail de boas-vindas fica no MailerLite). Sem imagens, então não há `assets/`. QA em `qa/`.
Mesmo sistema visual das páginas irmãs (`../vendas/`, `../jogo-gratis/`): tokens de cor, botão laranja, faixa DRAFT, caixas amarelas, rodapé e noindex.
Hoje a página **não faz nenhuma requisição externa**, **não grava nada** no navegador (nem localStorage, nem sessionStorage, nem cookie) e **o botão de acesso não abre nada**: no clique aparece uma nota `[DEMO]`.
A página **não hospeda nem embute jogo** e **não mostra o texto do prompt mestre**: só aponta para a área de acesso.

Para rodar o QA de novo: `node revisa-ia/agencia/entregas/paginas/obrigado-compra/qa/qa-obrigado-compra.js`

## Versões da página

Uma página só. A versão vem de um parâmetro **sem dado pessoal** na URL, lido por JS com whitelist (`CONFIG.versionParams`). Sem parâmetro, ou com parâmetro/valor desconhecido, a página mostra a **V1 (básica)**. Sem JavaScript, também V1.

| Versão | Quem vê | Blocos | URL (nomes provisórios) |
|---|---|---|---|
| V1 | Só o principal | 1, 2, 3, 5, 6 | `[BUYER THANK-YOU URL]` |
| V2 | Principal + bump | V1 + 4A | `?v=bump` ou `?addon=1` |
| V3 | Principal + upsell (se aprovado) | V1 + 4B | `?pack=yes` (o mesmo de `pagina-upsell.md`) ou `?v=pack` |
| V4 | Principal + bump + upsell | V1 + 4A + 4B | `?v=bump-pack` ou `?addon=1&pack=yes` |
| V5 | Upsell recusado pelo cartão | 0 + V1 (+ 4A com bump) | `?pack=declined` ou `?v=pack-declined` (com bump: `?v=bump-pack-declined` ou `?addon=1&pack=declined`) |
| Pendente | Pagamento ainda não aprovado | Pendente + 5 (ajuda e garantia) | `?status=pending` ou `?v=pending` |

Regras: **pendente vence tudo** (nunca diz "Your purchase went through"; esconde 1, 2, 3, 4A, 4B e 6). "Recusado" vence "pack". Chave repetida: vale a primeira. Maiúsculas viram minúsculas. Qualquer valor com `@` é descartado.
Na faixa DRAFT há links para pré-visualizar cada versão. Somem junto com a faixa.

### Chaves do CONFIG (no `<head>`)

| Chave | O que faz |
|---|---|
| `accessUrl` | `[ACCESS LINK]`. Vazio = nota `[DEMO]` no clique |
| `supportEmail` | `[SUPPORT EMAIL]`. Preenchido, as 4 caixas `data-support-email` viram `mailto:` |
| `legal.terms` / `.privacy` / `.refund` | Links do rodapé. Refund = Terms com âncora da seção 8 |
| `upsellEnabled` | `true` no rascunho. **Se o upsell não for aprovado:** `false` (ignora V3, V4, V5) e apagar os blocos 0 e 4B |
| `bumpFallback` | `false`. Use `true` se a Hotmart **não** conseguir avisar a página que houve bump: o bloco 4A aparece para todos em forma condicional ("Added the Subject Prompt Pack?" / "If you added it at checkout, it's [BUMP DELIVERY]."), como a copy recomenda |
| `versionParams` | Whitelist: chave → valor → flags. `[CONFIRMAR NA HOTMART]` os nomes reais. Para trocar, mude só aqui |

O CONFIG fica no `<head>` (e não no fim, como nas irmãs) porque a limpeza da URL precisa rodar **antes** do pixel.

## Como a Hotmart deve redirecionar `[CONFIRMAR NA HOTMART]`

O mais robusto é **nós** escrevermos as URLs de destino na Hotmart, já com o parâmetro da versão, em vez de depender do que a Hotmart anexa:

1. **Sem upsell (situação aprovada hoje).** Na configuração da página de obrigado/redirecionamento do produto principal: `https://worksheetarcade.com/[URL]` (V1). Se a Hotmart deixar uma URL diferente quando a compra tem o bump (por oferta ou por produto do bump), usar `…/[URL]?v=bump`. Se não deixar, `bumpFallback: true`.
2. **Com upsell (se aprovado), no funil de upsell de um clique da Hotmart:** botão "aceitar" → `…/[URL]?pack=yes` (com bump: `?v=bump-pack`); "recusar" → `…/[URL]` (com bump: `?v=bump`); cartão recusado no upsell → `…/[URL]?pack=declined`. Confirmar se a Hotmart tem destino próprio para recusa do cartão.
3. **Pagamento pendente.** Se algum meio de pagamento visível ao comprador dos EUA redireciona **antes** da aprovação, apontar esse caso para `…/[URL]?status=pending`. Se não der para separar, **não** redirecionar pendentes para esta página.
4. **Se a Hotmart anexar parâmetros dela** (transação, e-mail, nome etc.), a página remove tudo o que não está na whitelist com `history.replaceState`, antes do ponto do pixel. Mesmo assim, o certo é desligar isso na Hotmart, se possível.

## O que falta ligar (passo a passo)

| # | O quê | Onde no `index.html` | Como |
|---|---|---|---|
| 1 | Link de acesso `[ACCESS LINK]` | `CONFIG.accessUrl` | Colar a URL da área de compras/membros. O botão "OPEN WORKSHEET ARCADE" passa a abrir o link |
| 2 | Pixel Meta, só PageView | comentário `<!-- [PIXEL META] PageView ONLY ... -->` no `<head>`, **logo depois** do script de limpeza | Colar o código base do pixel ali, dentro de `if (window.WA_STATE && WA_STATE.urlClean) { … }`. **Não** disparar Purchase nem InitiateCheckout aqui (a Hotmart dispara; `guia-hotmart.md` itens 5 e 7). Nenhum nome, e-mail, telefone ou número de pedido em parâmetro de evento. Não mover o pixel para antes do script |
| 3 | Nomes dos parâmetros | `CONFIG.versionParams` | Ajustar depois de configurar os redirecionamentos (seção acima) |
| 4 | Upsell | `CONFIG.upsellEnabled` + blocos 0 e 4B | Se não aprovado: `false` e apagar os dois blocos |
| 5 | Bump sem aviso da Hotmart | `CONFIG.bumpFallback` | `true` se a Hotmart não informar o bump |
| 6 | E-mail de suporte e links legais | `CONFIG.supportEmail`, `CONFIG.legal` | Iguais aos das páginas irmãs |
| 7 | Fonte Plus Jakarta Sans | bloco `@font-face` comentado no `<style>` | Mesmo procedimento das irmãs (`.woff2` em `assets/fonts/`, sem Google Fonts) |
| 8 | Faixa de rascunho | `<div class="draft-bar">` logo após `<body>` | Apagar antes de publicar (leva junto os links de pré-visualização) |
| 9 | Indexação | `<meta name="robots" content="noindex, nofollow">` | **Manter** mesmo depois do lançamento: é página de comprador |
| 10 | "Do Not Sell or Share" | último item do rodapé | Só se o pixel entrar **e** o advogado pedir; senão, apagar |

## Privacidade (não quebrar ao ligar)

- Ordem no `<head>`: `CONFIG` → script de versão e limpeza (`history.replaceState`) → comentário `[PIXEL META]`. O QA confere essa ordem e que, no ponto do pixel, a URL já está limpa.
- Fica na URL só chave **e** valor da whitelist. Também sai o `#hash` que não seja um id simples de seção (ex.: `#email=…`), inclusive se aparecer depois do carregamento.
- É `replaceState`, não `pushState`: o botão Voltar não volta para a URL suja.
- Nada vai para localStorage, sessionStorage ou cookie. O estado (`window.WA_STATE`) existe só na memória.
- A página não mostra nome do comprador nem da criança (sem `{first name}`).
- `<meta name="referrer" content="strict-origin-when-cross-origin">`: quem clica num link daqui não leva a nossa URL completa.
- Limite conhecido: o pixel também lê `document.referrer` (a URL da Hotmart de onde a pessoa veio). Por padrão o navegador só passa a origem (`https://pay.hotmart.com/`) entre sites diferentes, mas isso depende da política de referrer da Hotmart `[CONFIRMAR NA HOTMART]`. Não dá para limpar isso do nosso lado.

## Marcadores visíveis (caixas amarelas) e onde trocar

Toda caixa amarela (`class="ph"` ou `class="ph-block"`) é texto provisório. Para trocar, substitua o elemento inteiro pelo texto final, sem a classe.

| Marcador | Bloco | Quem fornece |
|---|---|---|
| `[PENDING COPY: ...]` | Pendente | Copywriter, depois de confirmar na Hotmart quais meios ficam pendentes |
| `[ACCESS DELIVERY: ...]` | 1 | Técnico + diretor, depois de configurar a entrega (`guia-hotmart.md` item 6) |
| `[DIRECTOR FIRST NAME]` (2), `[SENDER EMAIL]` | 1, 6 | Diretor |
| `[SUPPORT EMAIL]` (4) | 1, 5 (2x), rodapé | `CONFIG.supportEmail` |
| `[TIME TO MAKE A GAME: ...]` | 2 | Diretor, após o teste. Até lá, título alternativo "Your first game, step by step" |
| `[AI REQUIREMENT: ...]` | 2, passo 1 | Diretor (mesmo texto da página de vendas) |
| `[SETUP GUIDE: ...]` | 2, jogo em partes | Copywriter, quando o guia existir |
| `[IPHONE STEPS: ...]` | 2, abrir o jogo | Diretor + técnico, teste em iPhone real |
| `[BUMP DELIVERY: ...]`, `[BUMP HOW TO USE: ...]` | 4A | Técnico + copywriter |
| `[GUARANTEE: confirmar a garantia do bump, Terms seção 8]` | 4A | Diretor |
| `[UPSELL: proposed, not approved ...]`, `[PACK DELIVERY: ...]`, `[GUARANTEE: proposed]` | 4B | Diretor (aprovar ou apagar o bloco) |
| `[RESPONSE TIME]` | 5 | Diretor (só o prazo que a equipe cumpre) |
| `[PENDENTE DE APROVAÇÃO DO DIRETOR: esta frase, Terms seção 8]` | 5, garantia | Diretor ("or it doesn't work with your setup") |
| `[REFUND STEPS: ...]` | 5 | Técnico, caminho de reembolso do comprador na Hotmart |
| `[Terms of Use]`, `[Privacy Policy]`, `[Refund Policy]` | Rodapé | `CONFIG.legal` |
| `[YEAR]`, `[COMPANY LEGAL NAME]`, `[POSTAL ADDRESS]` | Rodapé | Diretor |
| `[DO NOT SELL OR SHARE: ...]` | Rodapé | Advogado decide |
| `[DEMO]` (só no clique) | 1 | Some com `CONFIG.accessUrl` preenchido |

## Prints do QA (`qa/`)

`basica-*`, `bump-pack-*` e `pendente-*` em 390 e 1280 (topo e página inteira); `bump-390`, `pack-390` e `pack-recusado-390` (página inteira); `acesso-demo-*` (nota `[DEMO]`); `limpeza-url-390-topo` (depois da limpeza); `rodape-*`.
