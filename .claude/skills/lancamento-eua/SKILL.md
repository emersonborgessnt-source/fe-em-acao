---
name: lancamento-eua
description: Painel da agência Revisa para o lançamento do Revisa.IA nos EUA. Use quando o diretor digitar /lancamento-eua, pedir o status do lançamento, perguntar qual é o próximo passo ou pedir para a agência tocar uma fase do playbook.
---

# Lançamento Revisa.IA EUA · painel do diretor

1. Leia `revisa-ia/agencia/status.md`, `revisa-ia/agencia/briefing-revisa-eua.md` e `revisa-ia/agencia/playbook-lancamento-eua.md`.
2. Mostre ao diretor, em português e em poucas linhas:
   - a fase atual e quanto falta para D0, se a data estiver definida
   - as decisões pendentes (itens `[A DEFINIR]`) que travam a fase atual
   - as próximas 3 entregas e o agente responsável por cada uma
3. Se o diretor pediu uma tarefa ou fase específica, delegue ao agente certo:

| Tarefa | Agente |
|---|---|
| Plano, pesquisa, briefing, análise de resultados, status | `estrategista-lancamento` |
| Qualquer texto em inglês, prompt mestre em inglês | `copywriter-eua` |
| Campanhas, públicos, orçamento, métricas | `trafego-pago` |
| Criativos em PNG, calendário, roteiros de vídeo, edição | `criativos` |
| Páginas, jogo em inglês, pixel, automações, testes | `tecnico-lancamento` |
| FAQ, respostas, objeções, depoimentos autorizados | `suporte-vendas` |

   Tarefas independentes podem rodar em paralelo, por exemplo copy de e-mails e plano de tráfego.
   Tarefas dependentes vão em ordem: copy → página → QA; copy → criativo → plano de tráfego.
4. Ao final, peça ao `estrategista-lancamento` para atualizar `status.md`.
5. Feche com: o que foi entregue (com os caminhos dos arquivos) e a próxima decisão do diretor.

Regras que valem para todos: nada vai ao ar, é enviado ou é pago sem o diretor; nada de depoimento, número ou resultado inventado; `compliance-eua.md` vale para toda entrega.
