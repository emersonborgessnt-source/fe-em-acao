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

- [ ] Prompt mestre em inglês americano, com séries americanas (K–5, "3rd grade") e exemplos de conteúdo escolar dos EUA
- [ ] Jogo de exemplo em inglês (sugestão: um conteúdo de 3rd grade, como Math ou Reading)
- [ ] Landing page em inglês, com preço em dólar
- [ ] Checkout que venda em dólar e cuide de impostos americanos
- [ ] Termos de uso e política de privacidade em inglês

## 3. Público

**Primário:** pais e mães americanos de crianças de 6 a 10 anos (K–5) que acompanham a lição de casa e querem transformar revisão em brincadeira.
**Secundário (a validar):** famílias de homeschool; tutores particulares; professores do ensino fundamental.

**Dores para investigar e confirmar com pesquisa, não presumir:**
- Revisão para prova vira briga ou choro em casa
- Tempo de tela compete com o estudo
- Apps educativos prontos não seguem o conteúdo que a escola está passando

## 4. Oferta

| Item | Valor |
|---|---|
| Nome do produto nos EUA | [A DEFINIR] (manter "Revisa AI"? criar nome em inglês?) |
| Preço principal | [A DEFINIR] em USD |
| Order bump | [A DEFINIR] (no Brasil: atualizações futuras, pagamento único) |
| Garantia | [A DEFINIR] (prazo e condições) |
| Plataforma de checkout | [A DEFINIR] (ver `compliance-eua.md`, impostos) |
| Data de abertura do carrinho | [A DEFINIR] |
| Orçamento de mídia | [A DEFINIR] em USD por dia |
| Ferramenta de e-mail | [A DEFINIR] |
| Domínio | [A DEFINIR] |
| Rosto do lançamento | [A DEFINIR] (você grava em inglês? legenda? narração?) |

## 5. Identidade visual (manter)

- Cores: `#080B16` (fundo), `#111B36` (superfície), `#526EFF` (azul), `#986BFF` (roxo), `#FFAD55` (laranja, só ação e números), `#FFFFFF`
- Fonte: Plus Jakarta Sans
- Direção atual: fundo escuro e liso, uma cor de destaque (laranja), a luz azul→roxo como iluminação da marca, fotos de pessoas reais, títulos curtos e fortes, pouco efeito

## 6. Tom de voz em inglês

Caloroso, direto e confiante. De pai para pai, nunca de professor para aluno.
Frases curtas. Promessa honesta: o produto ajuda a revisar e engajar, **não promete notas nem resultados acadêmicos**.

## 7. Provas disponíveis (só use estas)

- O jogo de exemplo existe e funciona (6 fases, 60 questões, um arquivo)
- Prints reais do jogo em `revisa-ia/landing/assets/`

**Ainda não temos:** depoimentos, números de vendas, avaliações nem estudos. Nenhum agente pode criar esses itens.
