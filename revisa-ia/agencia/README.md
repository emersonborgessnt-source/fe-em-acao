# Agência Revisa · operação enxuta com agentes de IA

Agência de lançamento enxuta para levar o **Revisa.IA aos Estados Unidos**.
Cada função da agência é um agente do Claude Code com instruções próprias.
Você é o **diretor**: define a estratégia, aprova e é a única pessoa que publica, paga ou envia qualquer coisa.

## O time

| Agente | Função humana que substitui | Entrega |
|---|---|---|
| `estrategista-lancamento` | Estrategista / gestor do lançamento | Plano, cronograma, briefings para o time, status |
| `copywriter-eua` | Copywriter | Página de vendas, e-mails, anúncios, roteiros, tudo em inglês americano |
| `trafego-pago` | Gestor de tráfego | Estrutura de campanhas, públicos, orçamento, testes, leitura de métricas |
| `criativos` | Designer + social media + editor de vídeo | Criativos de anúncio em PNG, calendário de posts, roteiros de reels |
| `tecnico-lancamento` | Técnico de lançamento | Páginas, checkout, pixel, automações de e-mail, testes |
| `suporte-vendas` | Suporte / SDR | FAQ, respostas prontas, objeções, roteiro de atendimento |

Os arquivos dos agentes ficam em `.claude/agents/`, na raiz do repositório.

## Como usar

Abra o Claude Code neste repositório e peça, por exemplo:

- `/lancamento-eua` para o estrategista ler o status e propor o próximo passo
- "Use o copywriter-eua para escrever a página de vendas em inglês"
- "Use o criativos para gerar 3 anúncios de feed a partir do briefing"
- "Use o trafego-pago para montar a campanha de captação com US$ 30/dia"

## Arquivos que movem a operação

| Arquivo | Para que serve |
|---|---|
| `briefing-revisa-eua.md` | A fonte da verdade sobre produto, público e oferta. **Todos os agentes leem antes de trabalhar.** |
| `playbook-lancamento-eua.md` | As fases do lançamento, quem faz o quê e onde você aprova |
| `compliance-eua.md` | Regras dos EUA que nenhum agente pode quebrar |
| `status.md` | Onde a operação está agora. O estrategista atualiza |
| `entregas/` | Tudo o que os agentes produzem, separado por área |
| `ferramentas/render-criativos.js` | Transforma criativos HTML em PNG no tamanho de cada formato |

## O que fica com você (e não é automatizado)

- Aprovar a estratégia, o preço e cada peça antes de ir ao ar
- Publicar anúncios, posts e páginas; ligar o checkout; enviar e-mails
- Gastar dinheiro (mídia, ferramentas, domínio)
- Gravar vídeos com o seu rosto e a sua voz
- Decisões jurídicas e fiscais (empresa, impostos, termos de uso)

Os agentes **não inventam** depoimentos, números de resultado, avaliações nem ferramentas que o produto não usa.
O que ainda não foi decidido aparece como `[A DEFINIR]` no briefing, e os agentes param e perguntam.
