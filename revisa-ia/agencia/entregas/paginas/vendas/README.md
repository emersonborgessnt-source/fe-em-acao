# Página de vendas · Worksheet Arcade (rascunho)

Arquivo único: `index.html` (HTML, CSS e JS juntos), com a headline A ("Their worksheet, turned into a game.") de `entregas/copy/pagina-vendas.md`. Imagens em `assets/` (cópia dos WebP de `../jogo-gratis/assets/`, para a página funcionar sozinha). QA em `qa/`.
O sistema visual é o mesmo da página do jogo grátis: tokens de cor, botões, cards, FAQ, rodapé, faixa DRAFT e noindex.
Hoje a página **não faz nenhuma requisição externa** e **os botões de compra não abrem nenhum checkout**: no clique, aparece uma nota `[DEMO]` com os parâmetros que iriam para a Hotmart.

Para rodar o QA de novo: `node revisa-ia/agencia/entregas/paginas/vendas/qa/qa-vendas.js`

## O que falta ligar (passo a passo)

| # | O quê | Onde no `index.html` | Como |
|---|---|---|---|
| 1 | Link do checkout `[CHECKOUT LINK]` | `CONFIG.checkoutUrl`, no `<script>` do fim | Colar o link da oferta principal da Hotmart (`https://pay.hotmart.com/[CÓDIGO]?off=[OFERTA]`). Os dois botões (`data-checkout="offer"` e `data-checkout="final"`) passam a usar esse link com as UTMs guardadas. Vazio = rascunho. |
| 2 | Link do jogo grátis `[FREE GAME LINK]` | `CONFIG.freeGameUrl` | No rascunho aponta para `../jogo-gratis/index.html`. Trocar pela URL final da página do jogo grátis. Vale para os 5 links com `data-free-game`. |
| 3 | Pixel Meta, PageView | comentário `<!-- [PIXEL META] PageView -->` no `<head>` | Colar o código base do pixel. **Não** acrescentar InitiateCheckout nem Purchase: os dois são disparados pela Hotmart (guia-hotmart.md, item 7). Os comentários `[PIXEL META]` perto dos botões repetem esse aviso. |
| 4 | E-mail de suporte `[SUPPORT EMAIL]` | `CONFIG.supportEmail` | Com o e-mail preenchido, os 4 marcadores `data-support-email` viram links `mailto:`. |
| 5 | Links legais | `CONFIG.legal.terms`, `.privacy`, `.refund` | Com a URL preenchida, o link do rodapé perde a caixa amarela e os colchetes. **Refund Policy = seção 8 dos Terms of Use**: usar a URL dos Terms com a âncora da seção 8 (no rascunho, `/terms#refund-policy`). |
| 6 | Fonte Plus Jakarta Sans | bloco `@font-face` comentado no início do `<style>` | Mesmo procedimento da página do jogo grátis: `.woff2` (licença OFL) em `assets/fonts/` e descomentar. Sem Google Fonts. |
| 7 | Indexação | `<meta name="robots" content="noindex, nofollow">` | Apagar no dia do lançamento. |
| 8 | Faixa de rascunho | `<div class="draft-bar">` logo após `<body>` | Apagar antes de publicar. |
| 9 | "Do Not Sell or Share" | último item da lista do rodapé | Só se o pixel entrar **e** o advogado pedir (privacy policy, seção 5 e Parte 3, item 14). Senão, apagar o item. |

## UTMs (guia-hotmart.md, item 9)

- Na **primeira visita com UTMs**, a página guarda `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` e `utm_term` no `localStorage` (chave `wa_first_utm`, com data). Tudo dentro de `try/catch`: se o navegador bloquear o armazenamento, a página usa as UTMs da URL atual e não dá erro.
- Visitas seguintes, com ou sem UTMs, **não sobrescrevem** (a primeira visita vale). Depois de `CONFIG.utm.maxAgeDays` (30 dias), uma visita nova com UTMs substitui as antigas.
- No link do checkout entram `src` = `utm_source`, `sck` = `utm_content` e, se `CONFIG.utm.passUtmParams` for `true`, os `utm_*` como vieram. Parâmetro que já existe no `checkoutUrl` não é sobrescrito.
- **Privacidade:** só passam letras, números, `.`, `_` e `-` (o resto vira `-`). Qualquer valor com `@` é descartado. Parâmetros que não são UTM (`email=`, `name=` etc.) nunca são lidos. Nome ou e-mail nunca vão para a URL do checkout nem para o `localStorage`.
- `[CONFIRMAR NA HOTMART]`: limite de caracteres de `src`/`sck` (hoje cortamos em 100, `CONFIG.utm.maxLength`) e se a Hotmart também guarda `utm_*`.
- Atenção: com a regra "primeira visita vale", quem chegou por anúncio e depois compra pelo e-mail fica com `src` do anúncio. Se o diretor preferir "última visita", basta trocar a ordem em `firstTouchUtm()`.

## Regras (não quebrar ao ligar)

- Nenhum botão acima de "What you need" (`#offer`) leva ao checkout: eles rolam até `#offer`. O primeiro link real de checkout está em "Everything you get", depois do requisito de IA, do custo de cerca de $20/mês e do preço de $17. O QA confere isso.
- O bloco de prova (`[PROVA REAL QUANDO HOUVER]`) existe só como comentário HTML antes de "See it before you buy.". Só entra com depoimento real, autorizado por escrito, e aviso se a pessoa ganhou algo em troca (FTC).
- Sem contador, sem "vagas", sem prazo.
- O jogo nunca fica embutido nem hospedado numa página com pixel (COPPA).
- Vídeo, quando existir: arquivo hospedado no próprio site, com legenda, sem embed do YouTube ou do Vimeo (seria requisição de terceiros). O `<video>` pronto está no comentário `[VIDEO]`.

## Marcadores visíveis (caixas amarelas) e onde trocar

Toda caixa amarela (`class="ph"` ou `class="ph-block"`) é texto provisório. Para trocar, substitua o elemento inteiro pelo texto final, sem a classe.

| Marcador | Seção | Quem fornece |
|---|---|---|
| `[IMAGE TO PRODUCE: before/after]` | Hero (legenda) | Design; o `<img>` com alt está no comentário do hero. Hoje usa a capa do jogo. |
| `[AI REQUIREMENT: ...]` (2) | Como funciona; What you need | Diretor, após o teste (mesmo texto da página de obrigado e do e-mail de entrega) |
| `[VIDEO: ...]` | Como funciona | Diretor, gravação após o teste |
| `[CONFIRM AFTER REAL-DEVICE TEST: ...]` | O que tem dentro (leitura em voz alta) | Teste em iPhone e Android |
| `[PRINT TO PRODUCE: ... K ou 1st grade com 🔊]` | O que tem dentro | Print de um jogo de K/1st grade |
| `[PRINT TO PRODUCE: Oops Notebook]` | O que tem dentro | Print; `<img>` com alt no comentário logo acima |
| `[STORY: ...]` (3), `[DIRECTOR FIRST NAME]`, `[PHOTO: ...]` | A história | Diretor (só fatos reais) |
| `[CONFIRM: free plans ...]`, `[TIME TO MAKE A GAME: ...]` | What you need | Diretor, após o teste (não publicar tempo sem medir) |
| `[DELIVERABLES: ...]`, `[CONFIRM]` | Oferta | Diretor |
| `[BUMP: ...]` | Oferta | Texto exato da caixa do bump na Hotmart |
| `[PENDENTE DE APROVAÇÃO DO DIRETOR: this phrase]` | Garantia | Diretor ("or it doesn't work with your setup"; precisa bater com os Terms, seção 8) |
| `[REFUND STEPS: ...]` | Garantia | Caminho de reembolso da Hotmart, igual à Refund Policy |
| `[IPHONE: ...]`, `[CONFIRM: ...]` (2), `[RESPONSE TIME]` | FAQ | Diretor e teste em aparelho |
| `[SUPPORT EMAIL]` (4) | What you need, garantia, FAQ, rodapé | `CONFIG.supportEmail` |
| `[Terms of Use]`, `[Privacy Policy]`, `[Refund Policy]` | Rodapé | `CONFIG.legal` |
| `[YEAR]`, `[COMPANY LEGAL NAME]`, `[POSTAL ADDRESS]` | Rodapé | Diretor |
| `[DO NOT SELL OR SHARE: ...]` | Rodapé | Advogado decide |

## Prints

As imagens do hero e de "What's inside every game" vêm do jogo de exemplo e estão rotuladas como tal ("Screenshots from Moonbase Math Mission, our free 3rd grade sample game.").

Print da pergunta, no bloco "Read-aloud": a copy pede o 04 (moedas, `assets/game-question.webp`). O 04b (`assets/game-question-compact.webp`, "What is 3 × 6?") é do tema do jogo (multiplicação) e mostra **dois** botões Listen, na pergunta e na explicação. Recomendo o 04b. A linha pronta, com alt, está no comentário `QUESTION SCREENSHOT` logo acima do `<img>`.
