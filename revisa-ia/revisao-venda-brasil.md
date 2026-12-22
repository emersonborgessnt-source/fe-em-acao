# Revisa AI · Revisão para vender no Brasil

Data: 22/12/2026. O projeto dos EUA está **pausado**. Tudo dele está salvo em `agencia/` (ver `agencia/status.md`).

## 1. O que já existe

| Peça | Arquivo | Estado |
|---|---|---|
| Prompt Revisa.IA 2.1 PRO (o produto) | `agencia/entregas/produto/prompt-mestre-pt-v2.1-original.md` | Original do Emerson, 442 linhas. Ainda não tem as melhorias que nasceram no trabalho dos EUA (ver seção 4). |
| Jogo real "A Cozinha Mágica da Manu" | `landing/jogos/cozinha-magica-da-manu.html` (cópia idêntica em `cozinha-magica-da-manu-v1.html`) | Abre no celular e no computador, sem erros e sem nenhuma conexão externa. |
| Landing de vendas (R$ 19,90 + adicional de R$ 7,90) | `landing/index.html` | Estrutura e textos prontos. Faltam os itens da seção 2. |
| Demo para mostrar aos amigos | `revisa-ai-landing-demo.html` | Arquivo único com imagens e jogo embutidos. |

## 2. O que falta para a landing vender (bloqueia o lançamento)

1. **Link do checkout:** `CONFIG.checkoutUrl` está vazio, e a plataforma (Hotmart, Kiwify ou Eduzz) ainda não foi escolhida.
2. **Garantia de 7 dias:** a página não fala em garantia. Em compra pela internet, o Código de Defesa do Consumidor (art. 49) dá 7 dias para desistir. A página precisa dizer isso, e pode oferecer mais, por exemplo 7 ou 30 dias.
3. **Termos de uso e política de privacidade (LGPD):** os links em `CONFIG.legal` estão vazios. Os rascunhos dos EUA podem servir de base, mas precisam ser adaptados para o Brasil.
4. **Identificação do vendedor:** `CONFIG.companyInfo` está vazio. A página precisa mostrar CPF ou CNPJ, o e-mail de contato e o domínio. Hoje aparece `SEU-DOMINIO.com.br`.
5. **Condições do adicional de R$ 7,90:** a página diz "Condições e duração:" e deixa o campo vazio. É obrigatório informar antes da compra, por exemplo "atualizações por 12 meses a partir da compra".
6. **Quais IAs funcionam:** a página diz "ferramenta de IA compatível" sem citar nenhuma. Depende do teste prático (seção 5).
7. **Fotos reais:** os espaços da família e do Emerson ainda estão vazios.
8. **"Orientações de utilização":** a oferta promete esse material, que ainda não existe como arquivo.

## 3. Problemas encontrados nesta revisão

- **Corrigido:** no celular, a página rolava 20 px para o lado por causa da animação de entrada dos blocos. Corrigi em `landing/index.html` e no demo e conferi: 390 px sem rolagem lateral, nenhum erro.
- **Fonte do Google:** a landing carrega a Plus Jakarta Sans do Google (2 conexões externas). Na landing isso é aceitável, mas precisa constar na política de privacidade. Outra opção é hospedar a fonte junto da página.
- **Promessas a conferir no teste:** "recebe o jogo pronto em HTML" e "não precisa saber programar". Nos planos gratuitos de IA, o jogo pode vir cortado, e aí a pessoa precisa juntar partes.

## 4. Melhorias do trabalho dos EUA que valem para o Brasil

O prompt em inglês foi testado e corrigido. Estas regras devem voltar para o prompt em português:

1. **Entrega em partes:** se o jogo não couber numa resposta, a IA avisa, numera as partes e, no fim, ensina a juntar.
2. **Regra de privacidade:** o jogo não se conecta à internet, não usa fonte da web, não tem link e guarda o progresso só no aparelho.
3. **Os 12 ajustes do técnico:**
   - rótulo de estudo por matéria;
   - apelido quando não há nome;
   - nenhuma palavra quebrada no celular;
   - variedade na tabuada;
   - moedas e relógios desenhados com o valor;
   - voz que só aparece quando existe;
   - pontos que não mudam no treino;
   - barra de cima no celular.
4. **Dica de privacidade para o pai:** tapar o nome da criança, da professora e da escola antes de mandar a foto para a IA.
5. **Honestidade sobre a IA:** dizer, antes da compra, qual plano de IA dá o melhor resultado e que ele é pago à parte.

## 5. Ordem sugerida de trabalho

1. **Teste prático do prompt** em ChatGPT, Gemini e Claude, nos planos grátis e pagos, com uma folha real. Isso define o texto de "IA compatível" e se a entrega em partes precisa entrar.
2. **Prompt PT v2.2** com as melhorias da seção 4.
3. **Orientações de utilização** (PDF ou página): o passo a passo do comprador.
4. **Decisões comerciais:** plataforma de checkout, garantia, condições do adicional, CPF ou CNPJ, domínio e e-mail.
5. **Termos e política de privacidade** para o Brasil.
6. **Landing final** com os dados preenchidos, as fotos reais e um novo QA no celular.
7. **Divulgação** (orgânico, anúncios e e-mails), quando a página estiver pronta.
