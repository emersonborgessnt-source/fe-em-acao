# Encaminhamentos · quando o suporte passa o caso adiante

> Documento interno, em português. Os textos que vão para o cliente (respostas de espera) estão em inglês com tradução.
> Regra de ouro: o suporte **não resolve na criatividade** o que é técnico, jurídico ou fora da política. Encaminha com o caso bem descrito e avisa o cliente de que está andando, sem prometer prazo que ninguém definiu.

---

## 1. Vai para o `tecnico-lancamento`

Quando o problema é do **jogo**, do **prompt mestre**, das **páginas** ou das **automações**, e as macros não resolveram.

| Situação | Exemplo |
|---|---|
| Bug no jogo de exemplo (Moonbase Math Mission) | Botão que não responde, tela travada, questão com gabarito errado, celebração que não fecha, barra cobrindo conteúdo |
| Progresso zera mesmo no cenário certo | Aba normal, mesmo aparelho, mesmo navegador, mesmo arquivo, e ainda assim zerou (macro 5 não explica) |
| Som não funciona depois dos passos da macro 6 | Em um aparelho e navegador específicos |
| Arquivo não abre depois dos passos das macros 2 a 4 | Especialmente iPhone, enquanto o teste do diretor não foi feito |
| A IA erra do mesmo jeito repetidas vezes | Mesmo erro em vários clientes ou depois de todas as tentativas da macro 8: sinal de ajuste no prompt mestre |
| Página fora do ar ou com erro | Página do jogo grátis, página de obrigado, página de vendas, link de download quebrado |
| Checkout com problema | Bump aparecendo marcado, preço ou imposto errado, link do checkout quebrado |
| E-mail não chega para várias pessoas | Mais de um relato no mesmo dia de "não recebi o jogo grátis" (automação do MailerLite ou entregabilidade) |
| Qualquer sinal de que o jogo se conecta à internet | Pai relata pedido de rede, anúncio, link externo ou formulário dentro de um jogo. **Prioridade máxima:** é questão de COPPA. Avisar também o diretor |

---

## 2. Vai para o diretor

Quando o caso envolve **dinheiro fora da regra**, **reputação**, **jurídico** ou **decisão de negócio**.

| Situação | Por quê |
|---|---|
| Reembolso **depois dos 30 dias** | Fora da política. Só o diretor decide exceção. Não prometer nada ao cliente |
| Chargeback ou disputa aberta no cartão | Envolve a Hotmart e pode virar custo e bloqueio |
| Cobrança do bump sem o cliente ter marcado | Possível falha de checkout (ver também `tecnico-lancamento`). Reembolsar o bump é a resposta padrão, mas o diretor precisa saber |
| Reclamação pública (comentário, avaliação, post) que não se resolve com uma resposta curta | Risco de reputação |
| Imprensa, blog, podcast, influenciador | Decisão de marca e de divulgação (FTC) |
| Pedido de parceria, afiliado, escola, distrito, revenda, licença para turma | Decisão comercial. Não citar preço ou condição especial |
| Pedido para apagar dados (e-mail, dados de compra) ou pergunta jurídica sobre privacidade | Direitos de privacidade e política de privacidade. O diretor decide o procedimento com orientação jurídica |
| Mensagem de criança, ou criança que enviou dados | COPPA. Ver macro 16 |
| Ameaça de processo, menção a advogado, órgão público (FTC, procuradoria estadual) | Jurídico. Não responder o conteúdo; só confirmar o recebimento |
| Depoimento com foto ou vídeo da criança, ou depoimento falando de notas | Precisa de autorização separada e decisão de uso (ver macro 15) |
| Pedido de algo que não está no briefing | Prazo, bônus, desconto, versão em outra língua, recurso novo. Não prometer |

---

## 3. O que coletar antes de encaminhar

Coletar só o necessário para reproduzir o problema. **Nunca pedir dados da criança além do primeiro nome, e o primeiro nome só se for indispensável** (quase nunca é: para depurar um jogo, ele não importa).

**Sempre:**
- E-mail do cliente (o que ele usou no cadastro ou na compra)
- Data e hora aproximadas do problema
- O que ele tentou (quais passos da macro)

**Problema no jogo ou no arquivo:**
- Aparelho e modelo (ex.: iPhone 13, Samsung Galaxy A54, notebook Windows)
- Sistema, se ele souber (iOS 18, Android 15, Windows 11, macOS)
- Navegador (Safari, Chrome, Edge, Firefox) e se estava em aba anônima
- Como abriu o arquivo (pelo e-mail, pela pasta Downloads, pelo app Arquivos, por outro app)
- Qual jogo: o de exemplo (Moonbase Math Mission) ou um gerado por ele
- Print ou vídeo curto da tela, **com nome completo, escola e rosto da criança cortados**
- Se for jogo gerado por ele: série, matéria e qual `[AI TOOL]` usou. Se puder, o arquivo do jogo, conferindo antes que não tem nome completo da criança

**Problema de compra ou acesso:**
- E-mail usado no checkout
- Número do pedido da Hotmart, se ele tiver
- **Nunca** pedir número de cartão, CPF/SSN, endereço ou senha

**Não coletar nem guardar:** sobrenome, escola, professora, cidade, data de nascimento ou foto da criança. Se chegarem sem pedir, seguir a macro 17 e apagar após resolver.

---

## 4. Modelo de encaminhamento

Copiar, preencher e enviar ao `tecnico-lancamento` ou ao diretor.

```
ENCAMINHAMENTO · SUPORTE
Para: [tecnico-lancamento | diretor]
Prioridade: [alta: COPPA, página ou checkout fora do ar, chargeback, imprensa | normal]
Cliente: [e-mail]  ·  Comprador? [sim/não]  ·  Data da compra: [se houver]
Canal: [e-mail | direct Instagram | direct Facebook | comentário | TikTok]

O que aconteceu (palavras do cliente, resumidas):
...

O que já foi tentado (macros enviadas):
...

Dados técnicos:
Aparelho/sistema: ...  ·  Navegador: ...  ·  Aba anônima? ...
Como abriu o arquivo: ...  ·  Jogo: [exemplo | gerado pelo cliente: série, matéria, AI TOOL]
Prints anexos: [sim, sem dados da criança | não]

Quantos clientes relataram o mesmo: ...
O que o cliente já ouviu de nós: [ex.: "avisamos que estamos olhando, sem prazo"]
Sugestão do suporte: ...
```

---

## 5. Respostas de espera para o cliente

Enviar quando o caso for encaminhado. Sem prometer prazo nem solução específica.

### 5.1 Caso técnico

**EN**

Hi {first name},

Thanks for all the details, that helps a lot. I've passed this to the person who builds the games, so they can take a close look. I'll write back as soon as I have an answer.

[SIGNATURE]

**PT**

Oi, {primeiro nome},

Obrigado por todos os detalhes, ajudam muito. Passei o caso para quem constrói os jogos olhar com calma. Volto a escrever assim que tiver uma resposta.

### 5.2 Caso para o diretor (reembolso fora do prazo, parceria, imprensa)

**EN**

Hi {first name},

Thanks for reaching out. This is something [DIRECTOR FIRST NAME] handles personally, so I've passed it along. You'll hear back from us directly.

[SIGNATURE]

**PT**

Oi, {primeiro nome},

Obrigado pelo contato. Isso é algo que o [PRIMEIRO NOME DO DIRETOR] cuida pessoalmente, então já passei para ele. Você vai receber resposta direto de nós.

> **Nota:** para reembolso fora do prazo, não escrever "we'll make an exception" nem "we'll see what we can do". Só confirmar que foi encaminhado.

### 5.3 Reclamação pública (resposta curta no comentário)

**EN**

So sorry this happened. We want to make it right. Could you send us a DM or email [SUPPORT EMAIL] so we can help?

**PT**

Sentimos muito pelo que aconteceu. Queremos resolver. Pode mandar um direct ou e-mail para [SUPPORT EMAIL] para a gente ajudar?

> **Nota:** não discutir em público, não apagar crítica legítima, não pedir dados no comentário. Se a reclamação ganhar tração, para tudo e chama o diretor.

---

## Checklist de compliance

- [x] Fala com adultos, não com crianças (mensagem de criança vai para o diretor, macro 16) · [x] Nenhum depoimento, número ou resultado inventado · [x] Nenhuma promessa acadêmica · [x] Preço e condições claros (reembolso fora dos 30 dias só com o diretor; nenhum prazo prometido) · [x] E-mail: não se aplica (respostas 1 a 1) · [x] Nenhuma coleta de dados dentro do jogo; coleta do suporte limitada a aparelho, navegador e print sem dados da criança, e relato de conexão de rede no jogo tratado como prioridade máxima
