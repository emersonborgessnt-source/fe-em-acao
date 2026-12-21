# Página do jogo grátis · Worksheet Arcade (rascunho)

Arquivo único: `index.html` (HTML, CSS e JS juntos). Imagens em `assets/` (WebP 600 px, feitas a partir de `entregas/produto/prints/`). QA em `qa/`.
Hoje a página **não faz nenhuma requisição externa** e **o formulário não envia nada**.

Para rodar o QA de novo: `node revisa-ia/agencia/entregas/paginas/jogo-gratis/qa/qa-jogo-gratis.js`

## O que falta ligar (passo a passo)

| # | O quê | Onde no `index.html` | Como |
|---|---|---|---|
| 1 | Formulário MailerLite | os dois comentários `<!-- [MAILERLITE EMBED] -->` (topo e chamada final) | Trocar cada `<form class="lead-form">` pelo embed do MailerLite (mesma lista/grupo). Manter labels, ids e o texto de consentimento. Depois apagar o handler de `submit` do `<script>` (ele só valida e mostra a mensagem `[DEMO]`). Redirecionar o sucesso para a página de obrigado. |
| 2 | Pixel Meta, PageView | comentário `<!-- [PIXEL META] PageView -->` no `<head>` | Colar o código base do pixel. |
| 3 | Pixel Meta, Lead | comentários `[PIXEL META] Lead` perto dos forms e no JS | `fbq('track','Lead')` só depois que o MailerLite confirmar o cadastro, sem nome nem e-mail nos parâmetros. |
| 4 | Links legais | `href="/privacy"`, `/terms`, `/refund` (consentimento e rodapé) | Trocar pela URL final e tirar a classe `ph` e os colchetes do texto. |
| 5 | Fonte Plus Jakarta Sans | bloco `@font-face` comentado no início do `<style>` | Baixar o `.woff2` (licença OFL), pôr em `assets/fonts/` e descomentar. Sem Google Fonts, para não ter requisição externa. Hoje usa a fonte do sistema. |
| 6 | Indexação | `<meta name="robots" content="noindex, nofollow">` | Apagar no dia do lançamento. |
| 7 | Faixa de rascunho | `<div class="draft-bar">` logo após `<body>` | Apagar antes de publicar. |

## Regras de privacidade (não quebrar ao ligar)

- **Nunca** passar nome ou e-mail na URL da página de obrigado (`?name=`, `?email=`). O pixel enviaria a URL inteira para a Meta. Se a página de obrigado precisar do nome, ele vem de outra fonte (ex.: `sessionStorage`) ou sai.
- O jogo **nunca** fica embutido (iframe) nem hospedado numa página com pixel ou analytics. O link de download aponta para um arquivo ou página sem pixel.
- Linha de aviso sobre o pixel da Meta: há um comentário `[PIXEL/META DISCLOSURE: pending the lawyer]` abaixo de cada texto de consentimento. Só escrever depois do advogado.

## Marcadores visíveis (caixas amarelas) e onde trocar

Toda caixa amarela (`class="ph"` ou `class="ph-block"`) é texto provisório. Para trocar, substitua o elemento inteiro pelo texto final, sem a classe.

| Marcador | Seção | Quem fornece |
|---|---|---|
| `[LEVELS]`, `[QUESTIONS]` | O que a criança encontra | QA final do jogo (build atual: 4 fases, 40 questões) |
| `[SCREENSHOT: Oops Notebook]` | O que a criança encontra | Fazer o print; o `<img>` pronto com alt está no comentário logo acima |
| `[STORY: ...]` (3 blocos) | Por que um pai criou isso | Diretor (só fatos reais) |
| `[DIRECTOR FIRST NAME]` | Assinatura | Diretor |
| `[PHOTO: ...]` | Por que um pai criou isso | Diretor; o `<img>` entra no lugar do comentário `[PHOTO]` |
| `[AI REQUIREMENT: ...]` | Como funciona | Diretor, após o teste |
| `[CONFIRM AFTER REAL-DEVICE TEST]` | FAQ | Teste em iPhone e Android |
| `[EMAIL FREQUENCY]` | FAQ | Diretor, depois da sequência de e-mails |
| `[PRIVACY POLICY LINK]`, `[TERMS LINK]` | Consentimento (2 forms) | URLs finais |
| `[Terms of Use]`, `[Privacy Policy]`, `[Refund Policy]`, `[SUPPORT EMAIL]` | Rodapé | URLs e e-mail finais |
| `[YEAR]`, `[COMPANY LEGAL NAME]`, `[POSTAL ADDRESS]` | Rodapé | Diretor (endereço exigido pelo CAN-SPAM) |

## Print da pergunta (04 ou 04b)

No bloco "Levels, not a worksheet." há duas linhas de `<img>`:
- linha A ativa: `assets/game-question.webp` (print 04, moedas)
- linha B comentada: `assets/game-question-compact.webp` (print 04b, "What is 3 × 6?")

Para trocar, comente a A e descomente a B. Cada uma já tem o alt correto.
