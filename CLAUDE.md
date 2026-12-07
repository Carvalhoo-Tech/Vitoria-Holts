> IMPORTANTE: neste projeto, SEMPRE use a skill `site-vitrine-animada`
> (~/.claude/skills/site-vitrine-animada/). Comece pelo SKILL.md: a seção 0
> diz qual arquivo ler pra cada tarefa (componentes.md tem código testado:
> copie e adapte). O site é interativo e cinematográfico. Nunca um site comum.

# Projeto: Vitoria Holtz Sulino | Advocacia Imobiliária

Site vitrine feito com a skill site-vitrine-animada, nicho: advocacia imobiliária (sem arquivo em `nichos/`: regras gerais + regras da OAB abaixo).

**Conceito:** NÃO é uma landing page de seções empilhadas. É uma **história contada pela rolagem**: o site abre com a Vitoria em pessoa (abertura B) e, ao rolar, um imóvel nasce na tela, como planta, depois como casa. Em seguida mostra os problemas escondidos e termina **protegido**. A casa é a personagem do site inteiro. Depois entra a vitrine de 5 áreas estilo Sip Theory (abertura A). O segundo grande momento é o **Diagnóstico do seu imóvel**, em que uma balança da justiça pende a cada resposta. Tudo acontece **enquanto a pessoa rola** (scrub), não por clique.

## ⚖️ Regras da OAB (valem mais que qualquer efeito)
Publicidade de advocacia segue o Provimento 205/2021 da OAB e o Código de Ética:
- **Sem preço**, sem honorários, sem "grátis" nem forma de pagamento. A vitrine NÃO tem o campo "a partir de R$".
- **Sem promessa de resultado** ("garantimos", "100%", "resolvemos rápido") e sem superlativo ("a melhor", "a nº 1").
- Tom **informativo e sóbrio**. Os textos dos posts dela servem de modelo. Nada de "Contrate já!": os botões dizem "Agendar uma consulta" ou "Falar com a Dra. Vitoria".
- **Nome + número da OAB** visível no topo ou no rodapé e na seção "Quem é".
- **Sem antes e depois, sem depoimentos** (nem de exemplo), sem logos de clientes, sem números inventados ("+500 casos").
- O Diagnóstico é **informativo**: nunca diz "seu imóvel está irregular". Diz "vale uma análise da documentação".
- Foto da Vitoria: **só foto real**. Nunca gerar a pessoa por IA.

## Abertura
- Escolhida (`aberturas.md`): **B. Apresentação**, com um toque de **E. Do projeto ao real** no fundo
- Combinação: **B → história da casa na rolagem → A (vitrine)**
- Por que: no Instagram a marca é ela (rosto, terno preto, fundo escuro). E o assunto dela é o imóvel no papel x o imóvel real.
- Detalhes deste cliente:
  - Fundo grafite com **linhas finas cobre de uma planta de terreno se desenhando** (SVG `stroke-dashoffset`, em loop lento, opacidade .25) atrás da Vitoria.
  - Vitoria recortada (`assets/vitoria-abertura.png`) entra de baixo com máscara. O nome **"Vitoria Holtz Sulino"** se escreve letra por letra (serifada), e embaixo vem "ADVOGADA IMOBILIÁRIA · OAB/UF 99999999" em condensada.
  - Frase: **"Seu imóvel merece proteção."** + botões "Agendar uma consulta" e "Fazer o diagnóstico ↓".
  - Na rolagem a foto dela encolhe e desliza pro canto, e as linhas da planta vão pro centro: viram o começo do Ato 1.

Frase-guia da vitrine: "Arraste pro lado. Encontre o seu caso."

## Cliente
- Nome do negócio: Vitoria Holtz Sulino | Advocacia Imobiliária
- Profissional: Dra. Vitoria Holtz Sulino
- OAB: **OAB/UF 99999999** (provisório: trocar pelo número real antes de publicar)
- Cidade / bairro: a confirmar (no site, por enquanto: "Atendimento online e presencial")
- WhatsApp (55DDDNUMERO): **`5599999999999`** (provisório: trocar pelo real antes de publicar)
- Instagram: @adv.vitoriaholtzsulino
- Endereço: a confirmar (não mostrar até ter)
- Horário: exemplo "Seg a sex, 9h às 18h" (confirmar)

## Identidade visual
- Fotos dela: fundo grafite/preto, terno preto ou camisa branca, luz suave lateral, clima sério e elegante. Nos posts aparecem quadradinhos cobre/laranja como detalhe, cards creme arredondados e madeira quente (escada).
- Cor fixa da interface (logo, botões, setas, contador): **cobre `#C26A3D`**

### Paleta (tirada das fotos e dos posts)
| Uso | Cor | Hex |
|---|---|---|
| Fundo principal | Preto puro (escolha do Gabriel, pediu 2x) | `#000000` (variação `#030303`; brilhos radiais no máximo `#110E0B`) |
| Fundo claro (seções de respiro) | Creme | `#F3EEE6` |
| Cor da marca | Cobre | `#C26A3D` |
| Destaque fino (linhas, balança) | Dourado envelhecido | `#B8945A` (só linha/detalhe, nunca texto pequeno) |
| Texto dourado pequeno em fundo escuro | Dourado claro | `#DDBF8C` (Oswald 500, ≥ 11,5px) |
| Texto em fundo claro | Quase preto | `#1A1A1A` |
| Texto em fundo escuro | Off-white | `#F5F1EA` |
| Alerta (pendências, uso mínimo) | Vinho | `#8E2F2F` |

### Logo (decisão de 07/12/2026: logo em metal gerada por IA)
- **Em uso:** monograma **VH dentro do contorno de uma casa, em cobre 3D** (Gemini, escolhida pelo Gabriel entre 3; original `assets/ia-original/logo-monograma-casa.jpeg`). O monograma desenhado em SVG (descrito abaixo) foi recusado ("esse logo não tá legal") e só sobra como símbolo `#vh` nos placeholders de foto.
- Arquivos: `assets/ia/logo-vh.webp` (708 px) e `m/` (420), `assets/logo-vh-topo.webp` (144 px, topo/rodapé/stories/capa do FAQ), `assets/favicon.png` e `apple-touch-icon.png`. O nome e "ADVOCACIA IMOBILIÁRIA" continuam em texto no código (nunca pedir texto à IA).
- **Loader:** o contorno da casa se desenha em linha cobre, a logo em metal aparece por cima e uma faixa de luz passa pelo metal (máscara com a própria logo), tudo em CSS no `<head>`; depois vem a balança em linha.
- **CTA final:** a logo substituiu a balança (ver item 11).
- Prompt que funcionou: o "B" (VH dentro do contorno de casa) e depois a versão em metal (prompt "C"), ambos no Gemini.

### Logo antiga (recusada, só referência)
- **Monograma "VH"** em Cormorant Garamond 600: o V e o H entrelaçados, com a perna direita do V passando por trás da haste esquerda do H. O travessão do H é substituído por um **telhado fino** (um "^" de traço reto), que liga as duas hastes e lembra uma casa. Uma linha horizontal fina embaixo funciona como base/terreno.
- Ao lado (ou embaixo, no celular): **"Vitoria Holtz Sulino"** em Cormorant itálico + "ADVOCACIA IMOBILIÁRIA" em Oswald espaçada, pequena.
- Cores: cobre `#C26A3D` no monograma; off-white ou quase preto no nome, conforme o fundo.
- Versões: completa (topo e rodapé), só o monograma (favicon, loader, botão flutuante).
- **Loader:** o monograma (logo 3D cobre, `assets/ia/m/logo-vh.webp`) se desenha em traço e aparece com um brilho passando; um traço dourado fino abre embaixo e sobem "Vitoria Holtz Sulino" (Cormorant itálico, off-white) + "ADVOCACIA IMOBILIÁRIA" (Oswald, `#DDBF8C`). **Sem balança no loader** (07/12: a balança de linhas ficou feia, e a foto real competiria com a logo; a balança de verdade já aparece em 3 seções).
- Salvar `assets/logo.svg` e `assets/logo-monograma.svg`. Mostrar à cliente para aprovar antes de publicar.
- Não usar "VHS" (lembra fita de vídeo).

### Tipografia
- Nomes e títulos: **Cormorant Garamond** (600, itálico para a assinatura dela)
- Subtítulos: **Oswald** (caixa alta, espaçada)
- Textos: **Inter**

## Tom dos textos
- **Técnico e confiável, mas simples**, como nos posts dela: frases curtas, perguntas que provocam ("Você sabe a diferença entre contrato, escritura e matrícula?"), linguagem do dia a dia. Pode usar primeira pessoa ("eu explico", "na análise, descobrimos").
- Sem emoji nos títulos. No máximo 🏡 ou ⚖️ na mensagem do WhatsApp.
- Frases dela pra reaproveitar: "Não é sobre papel. É sobre segurança." · "Seu imóvel merece proteção." · "A maioria das pessoas acha que o imóvel está regularizado… até descobrir que não está." · "Quantas propriedades estão nessa situação sem os proprietários saberem?"

## Seção "Quem é"
**Título:** Prazer, Vitoria.
> Sou advogada e atuo com Direito Imobiliário: regularização, usucapião, leilão e análise de negociações de imóveis.
>
> No dia a dia, vejo muita gente que levou anos pra conquistar um imóvel e descobre, no pior momento, que ele não está juridicamente seguro: na hora de vender, de financiar ou de dar em garantia.
>
> Meu trabalho é olhar a documentação antes do problema aparecer e explicar cada passo de forma simples, pra você decidir com segurança.
>
> Porque não é sobre papel. É sobre segurança.

- Formação e registro: OAB/UF 99999999 (provisório) · formação e especializações **PENDENTE** (perguntar à cliente; não inventar)

## Os universos da vitrine (slides)
| # | Universo | Fundo (gradiente radial de → para) | Tema | Subtítulo | Palavra gigante | Flutuantes | Preço |
|---|---|---|---|---|---|---|---|
| 01 | Regularização | `#F3EEE6` → `#D9C8B0` | claro | SEU IMÓVEL NO PAPEL E NA REALIDADE. | REGULAR | escalímetro, folha voando, pino de mapa, carimbo, chaves | — (OAB) |
| 02 | Usucapião | `#33402F` → `#161D15` | escuro | O TEMPO TAMBÉM CONSTRÓI DIREITOS. | POSSE | chaves, folha voando, pino de mapa, ampulheta, carimbo | — |
| 03 | Leilão | `#4E2222` → `#1F0D0D` | escuro | OPORTUNIDADE COM ANÁLISE ANTES DO LANCE. | LANCE | selo de cera, folha voando, chaves, cadeado, caneta | — |
| 04 | Análise de negociações | `#1F3842` → `#0C1A20` | escuro | ANTES DE ASSINAR, ENTENDA O QUE ASSINA. | CONTRATO | caneta, folha voando, selo de cera, carimbo, escalímetro | — |
| 05 | Segurança jurídica | `#2B2B2E` → `#111113` | escuro | O QUE É SEU PRECISA ESTAR NO SEU NOME. | PROTEÇÃO | cadeado, chaves, selo de cera, pino de mapa, folha voando | — |

Imagem principal de cada universo: 01 casa (`hero-01-casa`) · 02 chave (`hero-02-chave`) · 03 martelo (`hero-03-martelo`) · 04 contrato com caneta (`hero-04-contrato`) · 05 escudo (`hero-05-escudo`).

Descrições (1 linha):
- 01: "Escritura, registro e área corretos na matrícula, pra o imóvel valer o que ele é."
- 02: "Quando a posse é antiga e o documento não existe, a usucapião pode regularizar."
- 03: "Imóvel de leilão exige análise do edital, das dívidas e da ocupação antes do lance."
- 04: "Compra, venda e financiamento revisados antes da assinatura."
- 05: "Diagnóstico completo da documentação do imóvel."

Tags (2 ou 3 por slide): ex. 01 "Escritura · Matrícula · Área"; 02 "Posse · Documentação"; 03 "Edital · Dívidas · Ocupação"; 04 "Compra e venda · Financiamento"; 05 "Checklist · Prevenção".

Cada slide: rótulo `01 ——— REGULARIZAÇÃO`, nome grande, subtítulo, descrição, tags, **sem preço**, botão "Agendar uma consulta" com a mensagem:
```
Olá, Dra. Vitoria! Vi seu site e gostaria de agendar uma consulta sobre {área}. 🏡
```

## Transição e interatividade
- Passagem de cor: **onda** (`componentes.md` 16.3). O Gabriel achou o círculo repetitivo.
- Troca: a onda da cor nova sobe a partir da imagem, a imagem antiga sai girando pro lado do gesto, a nova entra com `back.out`, os flutuantes se espalham e voltam em stagger, o nome se escreve letra por letra e a palavra gigante desliza.
- Extras de acabamento: **loader com o monograma VH, traço dourado e o nome** (sem balança) · **sem grão** (a textura cinza por cima deixava o preto fosco; o Gabriel quer preto forte) · partículas leves de poeira dourada no Ato 1.
- Autoplay: só no celular (6 s, só com a vitrine na tela, para ao interagir). **No computador os slides passam com a rolagem** (vitrine presa, ~75% de tela por área); setas, bolinhas e teclado rolam a página até a área.
- **Setas uma em cada ponta, na altura do meio** (pedido do Gabriel: no canto de baixo ele descia e não via). Contador e bolinhas continuam embaixo. Dica: celular "Arraste pro lado", computador "Desça pra ver as 5 áreas." (nunca "Role": no trackpad o dedo também sobe pra descer).

## Estilo de animação (referência Higgsfield / Awwwards)
Escolhas do Gabriel (dez/2026): "os efeitos você escolhe, e que vá acontecendo enquanto rola". Então:
- **Stack:** GSAP + ScrollTrigger + Lenis; Motion só pra microinterações.
- **Rolagem que conta história:** as cenas principais (abertura → Ato 1, Documentos, Diagnóstico) são **pinadas com `scrub: 1`**. O que acontece na tela depende de quanto a pessoa rolou: rolar pra trás desfaz.
- **Hero:** abertura B (foto real dela + nome letra por letra + planta se desenhando). Sem vídeo e sem Spline.
- **Título letra por letra** nos nomes, e **texto linha por linha** nas frases dela.
- **Cards com profundidade** (rotateX + translateZ) e **tilt** no mouse; os cards de documento **giram** (frente e verso).
- **Seção presa com cards na horizontal** ("O problema aparece no pior momento").
- **Passagem de cor em onda** na vitrine.
- **Botões magnéticos** no computador (sem cursor customizado: o Gabriel não quer a bola seguindo o mouse); no celular, as mesmas cenas com menos camadas.
- **WhatsApp com mensagem pronta** em todos os botões, levando a área ou as respostas do diagnóstico.
- Respeitar `prefers-reduced-motion` (crossfade, sem scrub pesado) e 60 fps (animar só transform/opacity/clip-path).
- Fora do cardápio: montador, provador de cor, antes e depois (OAB), passeio em paradas (sem vídeo do escritório), Spline/modelo 3D.

## Rolagem depois da abertura (a história)
1. **Ato 1: "O imóvel que você acha que é seu"** (pinado ~500vh, `scrub: 1`). A casa (`hero-01-casa`) é a personagem. Texto à esquerda, uma linha por etapa, trocando linha por linha:
   1. *"Todo imóvel começa no papel."* As linhas cobre da planta (vindas da abertura) se fecham num terreno com cotas (`12,00 m`, `20,00 m`).
   2. *"Você conquistou."* A casa sobe de dentro da planta (`clip-path` de baixo pra cima), com sombra no chão e flutuantes (chaves, folha) entrando em 3 camadas.
   3. *"Mas a área real é maior do que diz a matrícula."* A casa vira **raio-x** (`casa-raiox` revelada por uma linha que varre da esquerda pra direita), a linha do terreno se estica pra fora da cota original e um contador de m² rola de `240 m²` para `312 m²` (números de exemplo, marcados como ilustração).
   4. *"E o problema aparece no pior momento."* A casa perde a cor (filter `grayscale` via opacity de uma cópia cinza, não `filter` animado), três etiquetas vinho entram tremendo: **Falta de registro · Matrícula com pendência · Documento que não garante propriedade**.
   5. *"Regularize."* Os documentos (escritura, matrícula, contrato) voam em arco até a casa e se encaixam atrás dela, as etiquetas são riscadas uma a uma e a casa volta a ter cor. Um **escudo** se desenha em linha dourada em volta (stroke).
   6. *"Seu imóvel merece proteção."* Frase enorme letra por letra; a casa encolhe e "cai" dentro do primeiro slide da vitrine (transição para o próximo bloco).
2. **Vitrine de universos** (100vh): as 5 áreas, passagem em onda.
   - **Depois da vitrine vem o "Quem é"** (decisão de 07/12/2026, ver o item 7): ele estava na tela 14 de 21 no celular e na 20 de 26 no computador, e quem parava no meio nunca conhecia a Vitoria. Agora começa na 7,5 (celular) e na 11,7 (computador). A ordem real é: abertura → Ato 1 → vitrine → Quem é → Documentos → momentos → Diagnóstico → Raio-X → Conteúdos → Como funciona → Dúvidas → CTA. Menu: Áreas · Quem é · Documentos · Diagnóstico · Raio-X.
3. **Contrato x Escritura x Matrícula: a balança pesa os documentos** (fundo creme; decisão de 07/12/2026). Título: *"Você sabe a diferença?"*. Balança (o vídeo da balança, mesmos quadros do Diagnóstico) à esquerda; à direita os 3 cards entram um por um, deitados (foto + nome na frente, explicação no verso).
   - A balança **desce do alto** enquanto a seção sobe. Para cada card: ele entra, a foto do documento voa em arco até um prato, o card gira (rotateX) mostrando o verso e a balança pende. **Contrato** → prato do Risco (pende pra esquerda) · **Escritura** → Protegido (volta ao equilíbrio) · **Matrícula** → Protegido (pende pra direita). Os nomes aparecem embaixo dos pratos (RISCO / PROTEGIDO).
   - Fecha com o **carimbo** (`float-carimbo`) batendo na matrícula e deixando o selo **"REGISTRADO"**, e o lema "Só é dono quem registra." + botão "Tirar uma dúvida".
   - **Computador e celular iguais** (o Gabriel pediu): presa com scrub (computador ~340vh, celular ~280vh), descer faz os documentos caírem e subir desfaz. No celular a seção ocupa a tela inteira (balança à esquerda, cards à direita) pra poder ficar presa. Depois da cena, hover/toque vira o card de novo.
   - Contrato: "Um acordo entre as partes. Sozinho, não transfere a propriedade." · Escritura: "Feita no cartório de notas. Formaliza a compra, mas ainda não basta." · Matrícula: "O registro no cartório de imóveis. É ela que diz quem é o dono."
4. **"O problema aparece no pior momento"** (seção presa, cards correndo na horizontal; no celular vira carrossel): Quando vai vender · Quando precisa dar em garantia · Quando vai financiar (e o risco do leilão) · Na hora do inventário. Cada card com um flutuante e uma linha de texto.
5. **Diagnóstico do seu imóvel** (o efeito "uau", ver Módulos).
6. **Raio-X do seu imóvel** (explorar por toque, ver Módulos).
7. **Quem é** (fica logo depois da vitrine, ver o item 2; **fundo preto** com brilho `#110E0B`, texto off-white, assinatura `--cobre-claro`, porque creme colado no creme do "Você sabe a diferença?" virava um bloco só): foto real dela revelada de baixo pra cima com máscara, texto linha por linha, assinatura "Vitoria Holtz Sulino" se escrevendo em itálico e, logo abaixo, "ADVOGADA · OAB/UF 99999999" em Oswald pequena com um traço cobre. **A OAB não fica em cima da foto** (pedido do Gabriel, 07/12: a pílula preta escondia a foto); continua visível na seção (regra da OAB).
8. **Conteúdos do Instagram:** cards em formato story **arrastáveis**, com as frases dos posts dela (texto, não print), e no fim "Ver mais no Instagram". Substitui depoimentos (OAB).
9. **Como funciona** (linha SVG que se desenha ao rolar): 1. Você me chama no WhatsApp · 2. Analiso a documentação do imóvel · 3. Explico o caminho e os próximos passos.
10. **Perguntas que eu mais ouço** (fundo preto, decisão de 07/12/2026): um **livro de registro** aberto. A capa abre uma vez quando o livro aparece; página da esquerda = **PERGUNTAS** (6), da direita = **RESPOSTA** (o texto da resposta é o título da página, em serifada grande) + botão "Perguntar sobre isso" (WhatsApp com a pergunta). **Sem virar folha ao clicar** (o Gabriel achou bugado, 07/12): a resposta antiga some devagar e a nova entra linha a linha no mesmo lugar, e um traço cobre corre embaixo da pergunta escolhida. No celular é uma página só: as perguntas esmaecem e a resposta entra (com a pergunta em itálico pequeno em cima); "← Perguntas" volta. A capa ainda abre uma vez (2,2 s). Textos em `FAQ` no `dados.js`, **rascunho: a cliente precisa aprovar**. Aviso: "Respostas gerais e informativas. Cada caso depende da análise da documentação."
11. **CTA final:** "Não é sobre papel. É sobre segurança." enorme, com a **logo em metal** (no lugar da balança, pedido do Gabriel em 07/12) que **inclina com o mouse** no computador e **com o giroscópio** no celular ("Incline o celular"; no iPhone, "Toque e incline o celular", que pede a licença do sensor). Ela flutua de leve e uma faixa de luz passa pelo metal a cada ~5 s. Sem sensor, balança sozinha de leve. Botão "Agendar uma consulta". A balança em vídeo segue nos Documentos e no Diagnóstico.
12. **Rodapé:** nome, OAB, cidade, Instagram, horário + botão flutuante de WhatsApp.

## Módulos interativos (`modulos.md`)

### Diagnóstico do seu imóvel (orçamento guiado + balança) — efeito principal
- Onde fica: depois da seção horizontal; o botão "Fazer o diagnóstico ↓" da abertura leva direto pra cá.
- Layout: **balança da justiça grande à esquerda** (computador) ou no alto (celular, ~38svh). À direita, um cartão grande por pergunta, com barra de progresso.
- Pratos da balança: esquerdo **"Risco"** (brilho vinho suave), direito **"Protegido"** (brilho dourado).
- Perguntas (respostas em cartões grandes: **Sim · Não · Não sei**):
  1. O imóvel tem escritura pública?
  2. A escritura está registrada no cartório de imóveis (matrícula no seu nome)?
  3. O IPTU está no nome correto?
  4. A área e as divisas descritas na matrícula batem com o imóvel real?
  5. O que você pretende fazer? (Vender · Comprar · Financiar · Herdei / inventário · Só conferir)
- Balança: cada "Sim" soma +1 em Protegido, e cada "Não" ou "Não sei" soma +1 em Risco. A balança troca de pose conforme o saldo, **uma imagem sai e a outra entra**: `balanca-equilibrada` (saldo 0) · `balanca-risco` (Risco pesa mais) · `balanca-protegido` (Protegido pesa mais), com crossfade + leve `rotate` (±4°) e um "quique" (`elastic.out(1, .5)`). Um pequeno documento voa da resposta até o prato correspondente antes da troca.
- **Mais vida (pedido do Gabriel, 07/12):** a balança (vídeo) chega balançando e assenta, respira de leve parada, gira um pouco no espaço com o mouse/giroscópio, **prevê o lado** quando o mouse passa na resposta (Sim → Protegido, Não/Não sei → Risco), assenta com quique leve (`elastic.out(1, .6)`, é resposta a clique) e, quando o documento cai no prato, solta faíscas (dourado ou vinho), o brilho do prato pulsa e o placar pula. Cartões de resposta inclinam com o mouse e têm uma luz cobre que segue o cursor (só com hover de verdade: no toque o cartão não fica aceso). Código: `est = { base, hover, sway, ent }` em `montarDiagnostico()`, somados num só `pos`.
- **Balança parada até a resposta mudar** (pedido do Gabriel, 07/12/2026): sem respiração, sem balanço de chegada, sem prévia no hover das respostas e sem girar com o mouse/giroscópio. Só pende (com quique leve) quando uma resposta muda o placar.
- Transição entre perguntas: o cartão escolhido encolhe e voa até a barra de progresso (vira um ícone), e a próxima entra de baixo com stagger. Respostas viram chips editáveis no topo.
- Resultado (sem alarmismo, sem promessa):
  - Mais "Sim": "Pelas suas respostas, a documentação parece em ordem. Uma conferência confirma e evita surpresas."
  - Algum "Não" ou "Não sei": "Pelas suas respostas, vale uma análise da documentação antes de {vender/comprar/financiar}."
  - Aviso fixo: "Este diagnóstico é informativo e não substitui a análise de um advogado."
- Fim: um check se desenha e aparece o botão "Enviar para a Dra. Vitoria".
- Mensagem do WhatsApp:
```
Olá, Dra. Vitoria! Fiz o diagnóstico do imóvel no seu site ⚖️

1. Escritura pública: Sim
2. Registro no cartório (matrícula): Não sei
3. IPTU no nome correto: Não
4. Área e divisas conferem: Não sei
Objetivo: Vender

Gostaria de agendar uma análise.
```

### Raio-X do seu imóvel (explorar por toque)
- Onde fica: depois do Diagnóstico.
- A casa grande (`hero-01-casa`) com a versão raio-x (`casa-raiox`) **por baixo**. No computador, o cursor vira uma **lupa redonda que revela o raio-x** onde passa (máscara circular seguindo o mouse com `gsap.quickTo`). No celular, a lupa segue o dedo e um botão alterna "Ver raio-x".
- 4 pontos pulsando (anel que expande e some): **Matrícula** · **Área e divisas** · **IPTU** · **Escritura**. Tocar num ponto dá zoom suave na área (scale 1.6, `power3.inOut`, .8 s) e um cartão desliza com 2 linhas explicando e o botão "Tirar uma dúvida" (WhatsApp: "Olá, Dra. Vitoria! Vi o Raio-X no site e tenho uma dúvida sobre {ponto} do meu imóvel."). Esc, botão ou toque fora voltam. No celular o cartão vira bottom sheet.

## Serviços (sem preço: regra da OAB)
| Área | Descrição curta |
|---|---|
| Regularização de imóveis | Escritura, registro, averbação e correção de área na matrícula |
| Usucapião | Judicial e extrajudicial |
| Leilão de imóveis | Análise de edital, dívidas e ocupação antes do lance |
| Análise de negociações | Compra e venda, contratos e financiamento |
| Segurança jurídica do imóvel | Diagnóstico completo da documentação |

## Efeito secundário
- Raio-X com lupa (seção 6) + a casa como personagem do Ato 1.

## Depoimentos
- Nenhum (OAB). No lugar: Conteúdos do Instagram.

## Imagens geradas com IA
- Objeto de marca: nenhum com logo. A unidade vem do **material**: madeira escura, latão/bronze envelhecido, papel creme e detalhes cobre.
- Ângulo e luz padrão: 3/4 frontal levemente de cima (~15°), luz suave do alto à esquerda, filete de luz quente na borda.
- Regras (todas): fundo verde chapado `#00FF00`, um objeto por imagem, sem texto nem enfeites, objeto inteiro e centralizado com margem, ≥ 1500 px. Gerar no **ChatGPT**, salvar em `assets/ia-original/` com o nome indicado; o Claude Code recorta para `assets/ia/*.webp`.
- Nenhuma parte é pintada pelo site, então **não precisa de versão magenta**. A balança "gira" trocando de pose: as 3 poses vêm da MESMA referência, na mesma conversa.

### Lista final (decisão de 07/12/2026: 13 imagens, não 19)
O Gabriel achou 19 imagens demais e quer objetos que **se mexem**, não só imagens paradas boiando. Ficou assim:
| Objeto | Como | Efeito |
|---|---|---|
| Casa + raio-x (passos 4 e 5) | imagem | sobe da planta, vira raio-x, perde a cor (Ato 1 e Raio-X) |
| Balança (passos 1 a 3) | 3 poses trocadas com quique | pende a cada resposta do Diagnóstico |
| Chave, martelo, contrato, escudo (passos 6 a 9) | imagem | entram girando e com profundidade na vitrine |
| Cadeado (passos 17A e 17B) | 2 poses: aberto e fechado | aberto nos problemas do Ato 1, fecha com clique e brilho dourado no "Regularize" |
| Flutuantes: chaves e selo (passos 12 e 13) | imagem | repetidos em todos os slides com posição, tamanho e giro diferentes |
| Folha e documentos (escritura, matrícula) | **3D no código (Three.js)**, sem imagem | dobram, ondulam, reagem ao dedo e voam até a casa |

- **Cortados:** passos 10 e 11 (viram cards em código), 14 carimbo, 15 folha (vira 3D), 16 pino, 18 escalímetro, 19 ampulheta. Nos flutuantes da vitrine, troque os cortados por chaves, selo, cadeado e a folha 3D.
- **Vídeo depois:** a ideia é trocar as poses por vídeo controlado pela rolagem (balança, cadeado, chave girando), gerado no Kling/Hailuo a partir da imagem com fundo verde e quebrado em ~60 quadros WebP. Por enquanto ficam as poses. O Gabriel vai ver se tem um gerador de vídeo gratuito.
- **Formato no ChatGPT:** quadrado na maioria; retrato pras balanças e o escudo; paisagem pra casa (a 5 no MESMO formato da 4).

### Passo a passo (ChatGPT)

**1. Balança equilibrada** (sem anexo) → 💾 `assets/ia-original/balanca-equilibrada.png`
```
Photorealistic product photo of a single classic scale of justice: antique brass and aged gold metal, tall central column on a round dark wooden base, horizontal beam perfectly level, two round shallow pans hanging from thin chains at exactly the same height, elegant and sober. Front view, slightly from above (about 15 degrees), soft studio lighting from the top left with a warm rim light on the edges. The whole scale fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background, no green reflections on the metal (neutral warm reflections). No text, no logo, no statue, no gavel, no books, no decorations. High resolution, at least 1500 pixels tall.
```

**2. Balança pendendo para a esquerda** (📎 anexar a `balanca-equilibrada.png`, mesma conversa) → 💾 `assets/ia-original/balanca-risco.png`
```
Using the attached scale as reference (the SAME scale of justice, same brass and gold metal, same wooden base, same camera angle, same framing and same lighting), show it clearly unbalanced: the LEFT pan hangs much lower and the RIGHT pan is raised high, the beam tilted about 20 degrees down to the left, chains following the tilt naturally. Nothing inside the pans. The whole scale fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background. No text, no decorations. High resolution, at least 1500 pixels tall.
```

**3. Balança pendendo para a direita** (📎 anexar a `balanca-equilibrada.png`, mesma conversa) → 💾 `assets/ia-original/balanca-protegido.png`
```
Using the attached scale as reference (the SAME scale of justice, same brass and gold metal, same wooden base, same camera angle, same framing and same lighting), show it clearly unbalanced to the other side: the RIGHT pan hangs much lower and the LEFT pan is raised high, the beam tilted about 20 degrees down to the right, chains following the tilt naturally. Nothing inside the pans. The whole scale fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background. No text, no decorations. High resolution, at least 1500 pixels tall.
```

**4. Casa (personagem do site e universo 01)** (sem anexo) → 💾 `assets/ia-original/hero-01-casa.png`
```
Photorealistic architectural miniature of a single modern Brazilian two-story house, like a high-end architect's scale model: white walls, warm wood panels, large glass windows with soft interior light, flat roof, small garden lawn on its own square base, sitting on a thin rectangular plinth. 3/4 front view, slightly from above (about 20 degrees), soft studio lighting from the top left with a warm rim light. The whole house and base fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background. No people, no cars, no text, no street, no neighboring houses, no decorations. High resolution, at least 1500 pixels wide.
```

**5. Casa em raio-x** (📎 anexar a `hero-01-casa.png`, mesma conversa) → 💾 `assets/ia-original/casa-raiox.png`
```
Edit this exact image. Keep the house, its shape, position, size, camera angle, framing and the green background exactly the same. Change only the style of the house: turn it into a technical architectural blueprint hologram, thin glowing copper-orange lines (#C26A3D) showing the outer walls, floors, interior rooms and structure as if seen through the walls, on a translucent dark graphite body, with dimension lines along the edges of the base but NO numbers and NO letters. Do not change anything else. Solid pure chroma green background (#00FF00), flat, no gradient, no shadow.
```

**6. Chave (universo 02, Usucapião)** (sem anexo) → 💾 `assets/ia-original/hero-02-chave.png`
```
Photorealistic product photo of a single large antique brass house key with an ornate round bow, slightly worn aged metal, attached by a small ring to a simple wooden house-shaped keychain. Floating diagonally at about 30 degrees, 3/4 view, soft studio lighting from the top left with a warm rim light. The whole key and keychain fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background, no green reflections on the metal. No text, no engraving, no decorations. High resolution, at least 1500 pixels wide.
```

**7. Martelo de leilão (universo 03, Leilão)** (sem anexo) → 💾 `assets/ia-original/hero-03-martelo.png`
```
Photorealistic product photo of a single dark walnut wooden auction gavel with a polished brass band, resting diagonally on its round wooden sound block, as one object. 3/4 view, slightly from above (about 15 degrees), soft studio lighting from the top left with a warm rim light. The whole gavel and block fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background. No text, no engraving, no books, no scales, no decorations. High resolution, at least 1500 pixels wide.
```

**8. Contrato com caneta (universo 04 e card "Contrato")** (sem anexo) → 💾 `assets/ia-original/hero-04-contrato.png`
```
Photorealistic product photo of a small neat stack of cream-colored contract papers, slightly fanned, with an elegant black and gold fountain pen resting diagonally on top, as one object. The papers show only faint grey lines suggesting text, no readable words, no letters, no signature. 3/4 view, slightly from above (about 20 degrees), soft studio lighting from the top left. The whole stack and pen fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background. No text, no logo, no decorations. High resolution, at least 1500 pixels wide.
```

**9. Escudo (universo 05, Segurança jurídica)** (sem anexo) → 💾 `assets/ia-original/hero-05-escudo.png`
```
Photorealistic product photo of a single heraldic shield made of aged bronze and dark graphite metal, with a simple embossed house silhouette in the center, polished beveled edges catching warm light. Front view slightly tilted, soft studio lighting from the top left with a warm rim light. The whole shield fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background, no green reflections on the metal. No text, no letters, no crest, no decorations. High resolution, at least 1500 pixels tall.
```

**10. Escritura com selo (card "Escritura")** (sem anexo) → 💾 `assets/ia-original/doc-escritura.png`
```
Photorealistic product photo of a single folded official deed document on thick cream paper, tied with a thin dark red ribbon and sealed with a round deep red wax seal with a simple embossed pattern (no letters). Only faint grey lines suggesting text, no readable words. 3/4 view, slightly from above, soft studio lighting from the top left. The whole document fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background. No text, no decorations. High resolution, at least 1500 pixels wide.
```

**11. Livro de registro (card "Matrícula")** (sem anexo) → 💾 `assets/ia-original/doc-matricula.png`
```
Photorealistic product photo of a single large open property registry book, like the ones in a Brazilian real estate registry office: thick hardcover in dark green leather with worn corners, cream pages with faint printed lines and only faint grey marks suggesting handwriting, no readable words, a thin red ribbon bookmark. 3/4 view from above (about 35 degrees), soft studio lighting from the top left. The whole book fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00) — make sure the book cover is dark green, clearly different from the background. Flat color, no gradient, no shadow on the background. No text, no decorations. High resolution, at least 1500 pixels wide.
```
(Se o recorte comer a capa verde, pedir de novo com "dark brown leather".)

**Flutuantes** (12 a 19): mesmo molde, um por imagem, sem anexo. Troque `[OBJETO]` pelo da tabela:
```
Photorealistic product photo of a single [OBJETO] floating in mid-air with a slight rotation, soft studio lighting from the top left with a warm rim light, sharp focus, realistic texture. The whole object fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background, no green reflections. No text, no letters, no decorations. High resolution, at least 1500 pixels on the longest side.
```
| # | [OBJETO] | 💾 Salvar como |
|---|---|---|
| 12 | small bunch of three brass house keys on a ring | `assets/ia-original/float-chaves.png` |
| 13 | round deep red wax seal with a simple embossed pattern, no letters | `assets/ia-original/float-selo.png` |
| 14 | wooden rubber stamp with a brass handle, seen from the side | `assets/ia-original/float-carimbo.png` |
| 15 | single sheet of cream paper gently curled as if flying in the wind, faint grey lines, no words | `assets/ia-original/float-folha.png` |
| 16 | copper map location pin | `assets/ia-original/float-pino.png` |
| 17 | small closed brass padlock | `assets/ia-original/float-cadeado.png` |
| 18 | triangular architect's scale ruler in light wood, no numbers | `assets/ia-original/float-escalimetro.png` |
| 19 | small brass and glass hourglass with cream sand | `assets/ia-original/float-ampulheta.png` |

(Se a ampulheta de vidro sumir no recorte, usar `recorte_misto.py`.)

**17A. Cadeado fechado** (sem anexo, conversa nova) → 💾 `assets/ia-original/float-cadeado.png`: use o molde acima com `small closed brass padlock`.

**17B. Cadeado aberto** (📎 anexar a `float-cadeado.png`, MESMA conversa) → 💾 `assets/ia-original/float-cadeado-aberto.png`
```
Using the attached padlock as reference (the SAME brass padlock, same size, same angle, same rotation, same lighting and same framing), show it OPEN: the shackle unlocked and raised, rotated slightly to the side, the body exactly in the same position. The whole padlock fully inside the frame with margin, centered. Solid pure chroma green background (#00FF00), flat color, no gradient, no shadow on the background, no green reflections. No text, no letters, no decorations. High resolution, at least 1500 pixels on the longest side.
```

**Sem imagem (feito em código):** folha e documentos em 3D (Three.js), cards de Escritura e Matrícula (HTML/CSS), planta do terreno (SVG), escudo em linha do Ato 1 (SVG), loader da balança (SVG), etiquetas de pendência (HTML).

## Integrações
- Agendamento: WhatsApp com mensagem pronta (área, diagnóstico ou ponto do Raio-X)
- Planilha de estoque: nenhuma
- Pagamento: nenhum (OAB)

## Arquivos para salvar em assets/
| Arquivo | O que é | De onde tirar |
|---|---|---|
| `assets/vitoria-abertura.png` | Foto real dela, corpo até a cintura, fundo liso (de preferência a de terno preto), alta resolução | Cliente (pedir original; não usar print do perfil) |
| `assets/vitoria-quem-e.jpg` | Segunda foto real (ex.: a de camisa branca) | Cliente |
| `assets/logo.svg` | Logo criada para o site (ver "Logo") | Feita em código pelo Claude Code |
| `assets/fotos/escritorio-*.jpg` | Fotos reais do escritório (opcional) | Cliente |
| `assets/ia-original/balanca-equilibrada.png` | Balança equilibrada | Passo 1 |
| `assets/ia-original/balanca-risco.png` | Balança pendendo para a esquerda | Passo 2 |
| `assets/ia-original/balanca-protegido.png` | Balança pendendo para a direita | Passo 3 |
| `assets/ia-original/hero-01-casa.png` | Casa (personagem + universo 01) | Passo 4 |
| `assets/ia-original/casa-raiox.png` | Casa em raio-x | Passo 5 |
| `assets/ia-original/hero-02-chave.png` | Chave (Usucapião) | Passo 6 |
| `assets/ia-original/hero-03-martelo.png` | Martelo de leilão | Passo 7 |
| `assets/ia-original/hero-04-contrato.png` | Contrato com caneta | Passo 8 |
| `assets/ia-original/hero-05-escudo.png` | Escudo (Segurança jurídica) | Passo 9 |
| `assets/ia-original/doc-escritura.png` | Escritura com selo | Passo 10 |
| `assets/ia-original/doc-matricula.png` | Livro de registro | Passo 11 |
| `assets/ia-original/float-*.png` | 8 flutuantes | Passos 12 a 19 |

## Decisões já tomadas
- Advocacia imobiliária: sem preço, sem promessa, sem depoimentos, com OAB visível (Provimento 205/2021).
- Abertura B (Vitoria) → Ato 1 da casa na rolagem → vitrine A com 5 áreas.
- Efeitos escolhidos pelo Claude a pedido do Gabriel, com tudo **acontecendo na rolagem** (scrub): Ato 1 da casa, documentos em leque, horizontal presa, Diagnóstico com balança (uau), Raio-X com lupa, onda na vitrine, letra por letra, tilt e botões magnéticos.
- Paleta grafite + creme + cobre (dos posts dela).
- WhatsApp e OAB provisórios (`5599999999999` / `OAB/UF 99999999`) até a cliente passar os reais.
- A cliente não tem logo: criar o monograma VH descrito em "Logo".
- **Site v1 construído (07/12/2026)** em `index.html` + `css/style.css` + `js/dados.js` + `js/main.js` (GSAP 3.12.5, ScrollTrigger, Lenis 1.1.13 por CDN). Todo dado da cliente em `dados.js`.
- **Imagens que chegaram fora da lista final foram aproveitadas:** carimbo, ampulheta e folha viraram flutuantes; escritura e livro de matrícula viraram fotos dos cards de documento e do voo do Ato 1 (o 3D em Three.js da folha ficou desnecessário).
- **Casa provisória:** veio só o raio-x (`casa-raiox`, sem a casa normal). Enquanto `IMAGENS.casa = false`, o raio-x escurecido faz o papel da casa (Ato 1, vitrine 01 e base do Raio-X). O verde que vazava no corpo translúcido foi puxado pra marrom-grafite no recorte.
- **Provisórios em SVG:** escudo (vitrine 05) e cadeado (Ato 1, flutuante) até as fotos chegarem. Foto da Vitoria: nunca pessoa gerada.
- **Cadeado no Ato 1:** aparece aberto em "o problema aparece" e fecha com quique em "Regularize".
- Vídeo da balança: **feito** (ver "Vídeos"). Cadeado: ainda nas poses SVG.
- Auditorias (07/12): abertura cabe nos 4 tamanhos; links do menu ok (o "#diferenca atrás do menu" é alarme falso: a caixa presa começa no topo, o conteúdo tem folga); contraste ok fora dos alarmes falsos conhecidos (verso escuro dos cards, botão); celular lento: 0 erros 404, ~1,1 MB, rolagem ~47 quadros/s.

## Feedback do Gabriel (07/12/2026) — não repetir
- **Menu do topo NUNCA some e troca de cor pelo fundo** (07/12): esconder ao descer fazia ele "travar" nas cenas presas (a rolagem vai e volta uns pixels). Fundo claro embaixo → letra escura e fundo creme; fundo escuro → letra clara e fundo preto `rgba(0,0,0,.9)`. A cor é medida no fundo real da seção embaixo do menu (só o que ocupa a largura toda; cards não contam), não numa lista de seções: `fundoClaro()` no main.js.
- **Celular sem menu:** criado o botão de menu (2 traços que viram X) com painel em tela cheia que abre em círculo a partir do botão; links numerados, botão "Agendar uma consulta", OAB e Instagram. Rolagem parada enquanto aberto.
- **"Você sabe a diferença?" no celular não prende mais a rolagem:** o leque abre sozinho quando a mesa aparece e o toque vira o card (dica "Toque nos cards pra ver o verso"). No computador continua presa (scrub), o Gabriel não reclamou lá.
- **Raio-X:** o nome do ponto nunca sai da imagem (ponto perto de baixo → nome em cima; perto da borda → alinhado pro lado de dentro). No celular a seção não força mais 100svh (sobrava meia tela preta antes do "Quem é").
- **Conteúdos do Instagram: esteira infinita** (pediu 2x). Os cards passam sozinhos da direita pra esquerda sem parar (60 px/s no celular, 80 no computador; 38/48 ficou lento), com os 5 cards copiados e um pulo invisível de um conjunto. A versão de ida e volta falhava: com 5 cards, numa tela larga não havia pra onde correr, e qualquer roda ou toque em cima parava tudo de vez. Agora só toque ou arrastar pausam, e ela volta logo (mouse na hora, dedo em 0,4 s, acelerando em 0,5 s; 2 s parecia travado, o Gabriel pediu); a roda vertical não para (desce a página); hover não pausa (com o mouse parado em cima, ela pareceria quebrada).
- **Selo vermelho (float-selo) SÓ na seção "Quando a documentação é cobrada"** (card "Quando precisa dar em garantia"). Fora da abertura, do Ato 1 e da vitrine (trocado por cadeado, ampulheta e carimbo). Pedido repetido do Gabriel: não voltar com ele em outro lugar.
- **Foto da abertura no computador:** a casa não encosta mais na borda de baixo (parecia cortada) e o contorno dourado fecha a casa inteira (paredes + chão).
- **Ato 1 no celular:** a barra de etapas parecia "arraste pro lado"; entrou o aviso "Continue descendo" (linha que pinga), que some quando a história anda. Nunca "Role pra baixo"/"Role" no aviso: no celular o dedo sobe pra descer a página, então a palavra fala da página ("descendo", "Desça"), não do gesto.
- **Link "Quem é" no celular cortava a foto:** o `data-foco` (texto) fazia a rolagem mirar só no texto; com as colunas empilhadas, a foto ficava atrás do menu. Agora `data-foco` só vale no computador; no celular a seção começa logo abaixo do menu. A `auditoria-menu.js` da skill tinha o mesmo furo e foi corrigida (agora acusa imagem cortada pelo menu).
- **Ato 1 não chega mais preto:** a 1ª etapa (frase + planta com cotas) monta enquanto a seção sobe; a saída presa da abertura caiu de 55% pra 32% da tela.
- **Saída das seções** só começa quando a próxima já ocupa meia tela (`start: "top 50%"`): antes, seção curta apagava enquanto a pessoa lia.
- **Foto real dela (07/12): a mesma nos dois lugares**, a de blusa de cetim branca com fundo grafite, a pedido do Gabriel. Veio de um print de 575×571 (`assets/fotos-original/vitoria-camisa-branca-print.png`, fora da entrega), então fica um pouco mole no computador: trocar pelo original em alta assim que ela mandar. Abertura: `assets/vitoria-abertura.webp` (800×1160, o fundo da foto foi esticado pra cima com desfoque pra preencher o telhado; no SVG, `<image width=400 height=580 y=-60 xMidYMax slice>`). "Quem é": `assets/vitoria-quem-e.webp` (720×900, 4:5). A de terno preto (print antigo, 233×497) saiu.
- **Preto bem forte (pediu 2x):** `#0E0E10` e depois `#050505` com brilho radial `#23…` ainda pareciam cinza. Agora fundo `#000000` e o centro dos gradientes no máximo `#110E0B`. Nunca clarear o fundo.
- **Letra dourada pequena não se lê:** texto pequeno em fundo escuro usa `--ouro-claro #DDBF8C`, Oswald 500, 11,5–13px. O `#B8945A` fica só em linhas.
- **Primeira carga não pode ser feia:** o loader se desenha só com CSS (no `<head>`), começa no primeiro quadro, sem esperar o GSAP do CDN; sai se dissolvendo enquanto a abertura já entra (sem cortina com borda dura e sem tela vazia no meio); a foto aparece inteira dentro da casa (nada de máscara em linha reta, que parece faixa cortada); letras do nome começam em `yPercent: 140` (com 115, pedaço do itálico aparecia antes da hora).
- **"Como funciona" nível expert:** a linha manda no ritmo. Ela se desenha com a rolagem e cada passo acende (ponto preenche, texto sobe) no instante em que a ponta da linha chega nele; nada aparece antes nem depois da linha.
- **Sem cursor customizado** (bola/anel seguindo o mouse). Cursor normal do sistema. A lupa do Raio-X continua (é o efeito da seção, não um cursor).
- **Tudo chega com leveza ao rolar** (computador e celular): distâncias curtas (y 16–36px), sem giro de entrada, sem `back.out`/elástico em entrada por rolagem, `power2.out` com 1–1,5 s, scrub 1,4–1,6 nas cenas presas, Lenis `lerp .075`. Quique só em resposta a clique (balança, troca da vitrine) e bem leve.
- **Card que gira no hover não pode tremer:** o ouvinte de mouse fica no invólucro parado (`.doc-voo`), nunca no elemento que gira (de lado, ele "sai" do mouse e entra em loop).
- **Imagem nunca por cima de texto:** a imagem tem área própria no layout (flex, `max-width`, `object-fit: contain`), o texto fica num bloco separado. Conferir medindo a interseção das caixas. No leque do celular, nenhum texto fica pela metade embaixo de outro card (cards voltam mostrando a frente; o da direita com o nome à direita).

## Passagens entre seções (07/12/2026)
- **Links do menu não mostram o caminho** (pedido do Gabriel, 07/12: ia "passando por todas" até o Quem é). Destino a mais de ~1,3 tela: a tela escurece com a logo (`.veu`, ~0,3 s), o site pula direto (`lenis.scrollTo immediate`), as cenas com scrub são finalizadas escondidas e o véu sai (~0,55 s). Perto, continua a rolagem suave. Código: `saltarPara()` no `main.js`.
- **Recusado pelo Gabriel:** borda curva subindo, seção nova passando por cima da anterior e onda cobrindo o fim do Ato 1. "Corta as coisas": cobria os botões do fim das seções, e clicar no menu fazia a seção chegar cortada.
- **No lugar:** nada passa por cima de nada. Enquanto a próxima seção sobe, o conteúdo da que sai sobe um pouco mais rápido (parallax, y −10vh), encolhe pra cima (scale .96, origem no topo) e esmaece até .55. Rolar pra trás desfaz (`scrub 1.2`). Código: `montarTransicoes()` no `main.js`.
- Conferido: clicando em cada link do menu, nenhum conteúdo chega transformado e nenhum botão fica coberto (computador e celular).
- **Faixa preta ao subir da "Você sabe a diferença?" pra vitrine (corrigido):** a saída mexia no `transform` da `.vitrine`, que é presa, e apagava o deslocamento do pin. Agora o fundo (`.vit-bg`) fica direto na seção e o resto está em `.vit-palco`; a saída só mexe no conteúdo (`.vit-palco`, `.raiox > :not(.rx-cartao)`, `.como > *`, `.faq > *`). Regra: nunca animar o transform de seção presa nem do fundo.

## Vídeos (adiado — fluxo em `videos.md` da skill)
Máximo 2 neste site. Gerar no Kling (Image to Video, 5 s, 16:9, padrão) a partir das imagens que já temos, com o prompt do `videos.md` ("Keep the flat solid green background (#00FF00) unchanged.").
| Arquivo | Seção | Efeito | Partida |
|---|---|---|---|
| `assets/video-original/cadeado-fechando.mp4` | Ato 1, "Regularize." | **Scrub na rolagem** (vira quadros WebP com alfa num canvas; rolar pra trás abre) | cadeado aberto → fechado |
| `assets/ia-original/kling_20261207_VIDEO_The_brass__3387_0.mp4` ✅ | Diagnóstico | **Toca a cada resposta**, indo até o quadro do saldo (diferença 1 = 55%, 2 = 82%, 3+ = 100%); "Protegido" = o mesmo vídeo **espelhado** no canvas (não precisa do 2º vídeo) | balança equilibrada → pende pra esquerda |
- **A mesma balança em vídeo aparece em 2 lugares** (07/12): Documentos (scrub) e Diagnóstico (a cada resposta). No CTA ela deu lugar à logo. Os quadros são baixados uma vez só (`quadrosBalanca()` no main.js). Ida e volta = vídeo de trás pra frente; outro lado = espelhado. **Não precisa de vídeo novo.**
- Os quadros tinham uma sombra cinza semitransparente na base (some no preto, aparece no creme): limpa no recorte (embaixo de 70% da altura, pixel cinza com alfa < 240 vira transparente). Originais em `assets/video-original/balanca-quadros-com-sombra/`.
- Feito em 07/12: 32 quadros WebP com transparência em `assets/video/balanca/` (460 px, 1,3 MB) e `assets/video/balanca/m/` (300 px, 717 KB), desenhados num `<canvas>`; baixados só a 900 px da seção e decodificados antes de aparecer. Movimento reduzido ou falha no download: ficam as 3 poses em foto.
- O vídeo veio com fundo verde-acinzentado (não #00FF00) e sombra: o recorte por "verde acima do maior entre R e B" resolveu. **Marca d’água nos cantos** ("AI" e "KlingAI 4.0"; o recorte apaga os cantos). O Gabriel gerou no plano **pago**: a marca provavelmente veio do botão de download comum. Baixar de novo com "sem marca d’água" e refazer os quadros.

## Pendências
- [ ] Trocar o WhatsApp provisório `5599999999999` pelo real
- [ ] Trocar a OAB provisória `OAB/UF 99999999` pela real (com o estado)
- [ ] Cidade / endereço / horário / se atende online
- [ ] Fotos reais dela em alta resolução (abertura e "Quem é"): hoje é print do Instagram, provisório; idealmente 2 fotos diferentes
- [ ] Cliente aprovar a logo (VH na casa, cobre 3D, gerada por IA)
- [ ] Formação / especializações para o "Quem é"
- [x] Imagens recebidas e recortadas (07/12): 3 balanças, raio-x, chave, martelo, contrato, escritura, matrícula, chaves, selo, carimbo, folha, ampulheta
- [ ] Faltam: `hero-01-casa` (gerar ANEXANDO o casa-raiox, pra ficar alinhada), `hero-05-escudo`, `float-cadeado` + `float-cadeado-aberto`. Ao chegar: recortar, pôr em `assets/ia/` (+ `m/`) e virar `true` em `IMAGENS` no `dados.js`
- [ ] Ver um gerador de vídeo gratuito (Kling/Hailuo) pra trocar as poses por vídeo na rolagem
- [ ] Cliente revisar os textos antes de publicar (publicidade da OAB)
- [ ] Cliente aprovar as 6 respostas do "Perguntas que eu mais ouço" (`FAQ` no dados.js, escritas como rascunho)
- [ ] Baixar de novo o vídeo da balança **sem marca d'água** (o plano do Gabriel é pago) e refazer os quadros + a limpeza da sombra
