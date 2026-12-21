# Briefing · Revisa.IA nos EUA

> Fonte da verdade da operação. Todo agente lê este arquivo antes de trabalhar.
> Itens `[A DEFINIR]` são decisões do diretor. Nenhum agente preenche por conta própria.

## 1. Produto

**O que é:** um método com prompt mestre que transforma o conteúdo escolar da criança (folha de revisão, apostila, foto do caderno) em um **jogo educativo interativo**, entregue como **um único arquivo HTML** que abre no celular ou no computador, sem instalar nada e sem saber programar.

**Como funciona hoje (versão Brasil):**
1. O pai ou a mãe fotografa ou cola o conteúdo.
2. Responde perguntas rápidas: idade, série, nome da criança, tema, estilo, personagem, paleta.
3. Recebe um jogo completo com: modo Estudar antes de jogar, fases por conteúdo, 10 questões por conteúdo, sons, comemorações e botão Recomeçar. O progresso fica salvo no próprio aparelho.

**Exemplo real produzido:** "A Cozinha Mágica da Manu", com Língua Portuguesa do 3º ano: 6 fases e 60 questões.
Arquivos: `revisa-ia/cozinha-magica-da-manu-v1.html` e a landing em `revisa-ia/landing/`.

**Dados da criança:** o jogo não envia dados a nenhum servidor. O progresso fica no `localStorage` do aparelho. (Ver `compliance-eua.md`, COPPA.)

## 2. O que precisa existir antes de vender nos EUA (localização)

- [ ] Prompt mestre em inglês americano, com séries americanas (K–5, "3rd grade") e exemplos de conteúdo escolar dos EUA. Original em português: `entregas/produto/prompt-mestre-pt-v2.1-original.md`
- [ ] Jogo de exemplo em inglês (sugestão: um conteúdo de 3rd grade, como Math ou Reading). Também é o **lead magnet** do funil
- [ ] Landing page em inglês, com preço em dólar
- [ ] Checkout que venda em dólar e cuide de impostos americanos
- [ ] Termos de uso e política de privacidade em inglês

## 3. Público

**Primário:** pais e mães americanos de crianças do Kindergarten ao 5th grade que acompanham a lição de casa e querem transformar revisão em brincadeira. No marketing: **"K–5 (ages 5–11)"** na primeira menção e, depois, só as séries.
**Secundário (a validar):** famílias de homeschool; tutores particulares; professores do ensino fundamental.

**Dores, segundo a pesquisa de 21/12/2026** (`entregas/estrategia/pesquisa-publico-eua.md`; conferir cada número no link antes de usar em anúncio):
- ✅ **Forte:** a revisão vira briga ou choro em casa. Os pais chamam de *homework battles* e *homework meltdowns*
- ✅ **Média a forte (nova):** o pai não reconhece o jeito como a escola ensina Math hoje (*"new math"*, *"not how I learned it"*)
- ⚠️ **Fraca a média:** apps prontos não seguem o conteúdo da escola. Reformulada como pilar "the way their teacher teaches it"
- ⚠️ **Não apareceu com essas palavras:** tempo de tela competindo com o estudo. O que aparece é culpa com o tempo de tela
- ✅ **Desconfiança:** de IA usada por crianças e de apps com cobrança dentro do jogo

**Ritmo da revisão:** semanal. O study guide chega uns 2 dias antes da prova; spelling na segunda para a prova de sexta; a folha de Math na véspera.

## 4. Modelo de venda (decidido em 21/12/2026)

**Funil perpétuo de entrada**, não lançamento clássico:

`anúncio → jogo grátis de exemplo (lead magnet) → página de vendas → checkout com order bump`

O funil roda todos os dias e gera dados rápido. Um lançamento maior fica para quando o funil estiver provado.
As fases do `playbook-lancamento-eua.md` continuam valendo, com a Fase 4 (carrinho aberto) virando a **operação contínua** do funil.

## 5. Oferta

**Legenda:** ✅ decidido · 🧪 decidido como teste, pode mudar com os dados · [A DEFINIR] ainda falta

| Item | Valor |
|---|---|
| Nome do produto nos EUA | ✅ **Worksheet Arcade**, assinado "by Revisa" (decidido em 21/12/2026). Assinatura completa: "Worksheet Arcade · Their schoolwork. Their game." **Condicionado a:** busca oficial no USPTO (classes 9 e 41) e @worksheetarcade livre no Instagram e no TikTok. Ver `entregas/estrategia/verificacao-nomes.md` |
| Preço principal | 🧪 **US$ 17**. Subir para US$ 27 se a conversão aguentar |
| Order bump | 🧪 **Pacote de prompts por matéria** (Math, Spelling, Reading, Science) por **US$ 9**. Nunca pré-marcado |
| Garantia | ✅ **30 dias, dinheiro de volta, sem perguntas** |
| Plataforma de checkout | ✅ **Hotmart** no primeiro ciclo (decidido em 21/12/2026): Merchant of Record para compradores dos EUA, order bump, afiliados e pixel nativos, recebimento no Brasil. Taxa publicada: 9,9% + US$ 1,00 por venda acima de US$ 15. Reavaliar Lemon Squeezy quando o volume crescer. Ver `entregas/estrategia/opcoes-checkout-email.md` |
| Calendário | 🧪 **Fevereiro de 2027:** funil no ar com verba de aprendizado. **Março e abril de 2027:** empurrão maior, época das provas estaduais nos EUA |
| Orçamento de mídia | 🧪 **US$ 20 a 30 por dia por 2 semanas** (cerca de US$ 300 a 400) como verba de aprendizado. Escala só depois de ver o custo por venda |
| Ferramenta de e-mail | ✅ **MailerLite** (decidido em 21/12/2026). Começar no plano gratuito (250 assinantes, 3 automações) e subir para o pago **antes** de passar de 250, porque o gratuito pausa envios ao passar do limite. Endereço postal para o rodapé (CAN-SPAM): [A DEFINIR] |
| Domínio | ✅ **worksheetarcade.com** (livre em 21/12/2026). Comprar logo após as checagens do nome |
| Rosto | ✅ **O diretor aparece e grava em inglês, com legenda.** Apoio: vídeos de tela do jogo com narração. A criança só aparece com consentimento do responsável; caso contrário, só mãos e tela |

## 6. Ângulo central da mensagem

A história verdadeira de um pai que transformou a folha de revisão em jogo.
O produto é apresentado como ferramenta de pai para pai, não como plataforma de tecnologia.

## 6.1 Pilares de mensagem e uso da palavra "IA" (decidido em 21/12/2026)

**Pilares:**
1. **A folha da escola vira jogo** (a transformação, o produto)
2. **"The way their teacher teaches it":** o jogo nasce da folha da professora e segue o método dela
3. **"Pay once, no app, no in-game store":** pagamento único, sem app para instalar, sem loja nem cobrança dentro do jogo
4. **Um pai criou isso** (a história verdadeira do diretor)
5. **Privado por padrão:** o jogo não se conecta à internet

**IA:** fica **fora dos títulos, manchetes e ganchos**. Aparece só no "como funciona", com a ideia **"You use the AI. Your kid just plays."** Motivo: a pesquisa mostrou apoio caindo ao uso de IA por crianças.

## 6.2 Decisões de produto em inglês (21/12/2026)

| Item | Decisão |
|---|---|
| Tagline | ✅ **"Their schoolwork. Their game."** |
| Caderno de Erros | ✅ **"Oops Notebook"** |
| Leitura em voz alta (🔊) | ✅ Obrigatória para Kindergarten, 1st grade e leitores iniciantes |
| Faixa etária no marketing | ✅ "K–5 (ages 5–11)" |
| Jogo de exemplo / lead magnet | ✅ **3rd grade Math:** tabuada (multiplication facts) e valor posicional (place value) |

## 7. Identidade visual (manter)

- Cores: `#080B16` (fundo), `#111B36` (superfície), `#526EFF` (azul), `#986BFF` (roxo), `#FFAD55` (laranja, só ação e números), `#FFFFFF`
- Fonte: Plus Jakarta Sans
- Direção atual: fundo escuro e liso, uma cor de destaque (laranja), a luz azul→roxo como iluminação da marca, fotos de pessoas reais, títulos curtos e fortes, pouco efeito

## 8. Tom de voz em inglês

Caloroso, direto e confiante. De pai para pai, nunca de professor para aluno.
Frases curtas. Promessa honesta: o produto ajuda a revisar e engajar, **não promete notas nem resultados acadêmicos**.

## 9. Provas disponíveis (só use estas)

- O jogo de exemplo existe e funciona (6 fases, 60 questões, um arquivo)
- Prints reais do jogo em `revisa-ia/landing/assets/`

**Ainda não temos:** depoimentos, números de vendas, avaliações nem estudos. Nenhum agente pode criar esses itens.
