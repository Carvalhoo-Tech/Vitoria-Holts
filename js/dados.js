/* =========================================================================
   DADOS DO SITE — Vitoria Holtz Sulino | Advocacia Imobiliária
   Tudo o que é da cliente fica aqui. Textos seguem o Provimento 205/2021
   da OAB: sem preço, sem promessa de resultado, sem depoimentos.
   ========================================================================= */

// ⚠️ PROVISÓRIOS: trocar pelos reais antes de publicar
const WHATSAPP = "5599999999999";
const OAB = "OAB/UF 99999999";
const INSTAGRAM = "adv.vitoriaholtzsulino";
const ATENDIMENTO = "Atendimento online e presencial";
const HORARIO = "Seg a sex, 9h às 18h"; // exemplo: confirmar com a cliente

// Imagens que ainda não chegaram: false = usa o provisório (sem gerar 404).
// Quando o arquivo estiver em assets/ia/, troque para true.
const IMAGENS = {
  casa: false,      // assets/ia/hero-01-casa.webp (gerar a partir do casa-raiox, mesmo enquadramento)
  escudo: false,    // assets/ia/hero-05-escudo.webp
  cadeado: false,   // assets/ia/float-cadeado.webp + float-cadeado-aberto.webp
  vitoria: true,    // assets/vitoria-abertura.webp (foto REAL, fornecida pela cliente)
  vitoriaQuemE: true,  // assets/vitoria-quem-e.webp (foto REAL)
};

const ia = (nome) => `assets/ia/${nome}.webp`;
const iaM = (nome) => (innerWidth < 900 ? `assets/ia/m/${nome}.webp` : `assets/ia/${nome}.webp`);
const CASA = () => (IMAGENS.casa ? iaM("hero-01-casa") : iaM("casa-raiox"));
const ESCUDO = () => (IMAGENS.escudo ? iaM("hero-05-escudo") : "assets/svg/escudo.svg");
const CADEADO = () => (IMAGENS.cadeado ? ia("float-cadeado") : "assets/svg/cadeado.svg");

const MSG_PADRAO = "Olá, Dra. Vitoria! Vi seu site e gostaria de agendar uma consulta. 🏡";
const linkWhats = (msg = MSG_PADRAO) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* ---------- Ato 1: a história da casa ---------- */
const ATO = [
  "Todo imóvel começa no papel.",
  "Você conquistou.",
  "Mas a área real é maior do que diz a matrícula.",
  "E o problema aparece no pior momento.",
  "Regularize.",
  "Seu imóvel merece proteção.",
];
const PENDENCIAS = ["Falta de registro", "Matrícula com pendência", "Documento que não garante propriedade"];

/* ---------- Vitrine: os 5 universos ---------- */
const UNIVERSOS = [
  {
    id: "regularizacao", nome: "Regularização", sub: "SEU IMÓVEL NO PAPEL E NA REALIDADE.", palavra: "REGULAR",
    desc: "Escritura, registro e área corretos na matrícula, pra o imóvel valer o que ele é.",
    tags: ["Escritura", "Matrícula", "Área"], tema: "claro", cores: { de: "#F3EEE6", para: "#D9C8B0" },
    imagem: () => CASA(), raiox: () => !IMAGENS.casa,
    flutuantes: ["float-carimbo", "float-folha", "float-chaves", "cadeado"],
  },
  {
    id: "usucapiao", nome: "Usucapião", sub: "O TEMPO TAMBÉM CONSTRÓI DIREITOS.", palavra: "POSSE",
    desc: "Quando a posse é antiga e o documento não existe, a usucapião pode regularizar.",
    tags: ["Posse", "Documentação"], tema: "escuro", cores: { de: "#33402F", para: "#161D15" },
    imagem: () => iaM("hero-02-chave"),
    flutuantes: ["float-ampulheta", "float-chaves", "float-folha", "float-carimbo"],
  },
  {
    id: "leilao", nome: "Leilão", sub: "OPORTUNIDADE COM ANÁLISE ANTES DO LANCE.", palavra: "LANCE",
    desc: "Imóvel de leilão exige análise do edital, das dívidas e da ocupação antes do lance.",
    tags: ["Edital", "Dívidas", "Ocupação"], tema: "escuro", cores: { de: "#4E2222", para: "#1F0D0D" },
    imagem: () => iaM("hero-03-martelo"),
    flutuantes: ["float-ampulheta", "float-folha", "float-chaves", "cadeado"],
  },
  {
    id: "negociacoes", nome: "Análise de negociações", curto: "Negociações", sub: "ANTES DE ASSINAR, ENTENDA O QUE ASSINA.", palavra: "CONTRATO",
    desc: "Compra, venda e financiamento revisados antes da assinatura.",
    tags: ["Compra e venda", "Financiamento"], tema: "escuro", cores: { de: "#1F3842", para: "#0C1A20" },
    imagem: () => iaM("hero-04-contrato"),
    flutuantes: ["float-ampulheta", "float-folha", "float-carimbo", "float-chaves"],
  },
  {
    id: "seguranca", nome: "Segurança jurídica", sub: "O QUE É SEU PRECISA ESTAR NO SEU NOME.", palavra: "PROTEÇÃO",
    desc: "Diagnóstico completo da documentação do imóvel.",
    tags: ["Checklist", "Prevenção"], tema: "escuro", cores: { de: "#1C1C1E", para: "#050505" },
    imagem: () => ESCUDO(),
    flutuantes: ["cadeado", "float-chaves", "float-carimbo", "float-folha"],
  },
];
const msgArea = (area) => `Olá, Dra. Vitoria! Vi seu site e gostaria de agendar uma consulta sobre ${area}. 🏡`;

/* ---------- Contrato x Escritura x Matrícula ---------- */
const DOCUMENTOS = [
  { nome: "Contrato", img: "hero-04-contrato", texto: "Um acordo entre as partes. Sozinho, não transfere a propriedade.", onde: "ENTRE AS PARTES" },
  { nome: "Escritura", img: "doc-escritura", texto: "Feita no cartório de notas. Formaliza a compra, mas ainda não basta.", onde: "CARTÓRIO DE NOTAS" },
  { nome: "Matrícula", img: "doc-matricula", texto: "O registro no cartório de imóveis. É ela que diz quem é o dono.", onde: "CARTÓRIO DE IMÓVEIS" },
];

/* ---------- O problema aparece no pior momento ---------- */
const MOMENTOS = [
  { titulo: "Quando vai vender", texto: "O comprador pede a matrícula, e a área descrita não confere com o imóvel.", float: "float-chaves" },
  { titulo: "Quando precisa dar em garantia", texto: "O banco só aceita o imóvel que está registrado no seu nome.", float: "float-selo" },
  { titulo: "Quando vai financiar", texto: "Sem registro não há financiamento. E parcelas em atraso podem levar o imóvel a leilão.", float: "float-carimbo" },
  { titulo: "Na hora do inventário", texto: "Os herdeiros descobrem que o imóvel nunca foi registrado.", float: "float-ampulheta" },
];

/* ---------- Diagnóstico do seu imóvel ---------- */
const PERGUNTAS = [
  { id: "escritura", texto: "O imóvel tem escritura pública?", curto: "Escritura pública" },
  { id: "registro", texto: "A escritura está registrada no cartório de imóveis (matrícula no seu nome)?", curto: "Registro no cartório (matrícula)" },
  { id: "iptu", texto: "O IPTU está no nome correto?", curto: "IPTU no nome correto" },
  { id: "area", texto: "A área e as divisas descritas na matrícula batem com o imóvel real?", curto: "Área e divisas conferem" },
];
const RESPOSTAS = ["Sim", "Não", "Não sei"];
const OBJETIVOS = [
  { id: "vender", nome: "Vender", verbo: "vender" },
  { id: "comprar", nome: "Comprar", verbo: "comprar" },
  { id: "financiar", nome: "Financiar", verbo: "financiar" },
  { id: "inventario", nome: "Herdei / inventário", verbo: "seguir com o inventário" },
  { id: "conferir", nome: "Só conferir", verbo: "seguir" },
];
const AVISO_DIAGNOSTICO = "Este diagnóstico é informativo e não substitui a análise de um advogado.";

/* ---------- Raio-X do imóvel (pontos em % da imagem) ---------- */
const PONTOS_RAIOX = [
  { id: "matricula", nome: "Matrícula", x: 47, y: 18, linhas: ["É a certidão de nascimento do imóvel, no cartório de imóveis.", "Mostra quem é o dono, a área e se há ônus ou pendência."] },
  { id: "area", nome: "Área e divisas", x: 12, y: 80, linhas: ["A área construída e o terreno precisam bater com a matrícula.", "Ampliação sem averbação é das pendências mais comuns."] },
  { id: "iptu", nome: "IPTU", x: 84, y: 46, linhas: ["O cadastro da prefeitura deve estar no nome correto.", "IPTU no nome de outra pessoa não prova propriedade."] },
  { id: "escritura", nome: "Escritura", x: 40, y: 66, linhas: ["Formaliza a compra no cartório de notas.", "Sem registro na matrícula, a escritura sozinha não transfere."] },
];

/* ---------- Conteúdos (frases dos posts dela; substitui depoimentos) ---------- */
const CONTEUDOS = [
  { tag: "VOCÊ SABIA?", frase: "Você sabe a diferença entre contrato, escritura e matrícula?", cor: "#C26A3D" },
  { tag: "REGULARIZAÇÃO", frase: "A maioria das pessoas acha que o imóvel está regularizado… até descobrir que não está.", cor: "#33402F" },
  { tag: "PARA PENSAR", frase: "Quantas propriedades estão nessa situação sem os proprietários saberem?", cor: "#4E2222" },
  { tag: "SEGURANÇA", frase: "Não é sobre papel. É sobre segurança.", cor: "#1F3842" },
  { tag: "PROTEÇÃO", frase: "Seu imóvel merece proteção.", cor: "#2B2B2E" },
];

/* ---------- Perguntas que eu mais ouço (livro de dúvidas) ----------
   ⚠️ RASCUNHO escrito pelo Claude: a Dra. Vitoria precisa revisar e aprovar cada resposta
   antes de publicar (publicidade da OAB). Tom informativo, sem promessa. */
const FAQ = [
  { p: "Contrato de gaveta garante que o imóvel é meu?",
    r: "O contrato prova o acordo entre as partes, mas sozinho não transfere a propriedade. Para isso, é preciso a escritura (quando a lei exige) e o registro na matrícula, no cartório de imóveis." },
  { p: "Posso financiar um imóvel que não está regularizado?",
    r: "Em geral, o banco exige a matrícula regular, porque o imóvel fica como garantia do financiamento. Por isso, vale conferir a documentação antes de negociar." },
  { p: "Usucapião judicial ou no cartório: qual a diferença?",
    r: "A judicial tramita na Justiça. A extrajudicial é feita direto no cartório de imóveis, quando os requisitos e os documentos permitem. Nas duas, é preciso ter advogado." },
  { p: "Comprar imóvel de leilão é seguro?",
    r: "Pode ser uma oportunidade, desde que o edital, as dívidas do imóvel e a situação de ocupação sejam analisados antes do lance." },
  { p: "A área da matrícula é diferente da real. E agora?",
    r: "Existem procedimentos para corrigir a área na matrícula, no cartório ou na Justiça, conforme o caso. O primeiro passo é comparar a matrícula com uma medição atual do imóvel." },
  { p: "Herdei um imóvel. Já posso vender?",
    r: "Normalmente é preciso fazer o inventário e registrar a partilha na matrícula antes, para que o imóvel fique no nome dos herdeiros." },
];
const msgFaq = (pergunta) => `Olá, Dra. Vitoria! Vi no site a pergunta "${pergunta}" e queria tirar uma dúvida sobre o meu caso. 🏡`;

/* ---------- Como funciona ---------- */
const PASSOS = [
  { n: "01", titulo: "Você me chama no WhatsApp", texto: "Conta a situação do imóvel e o que pretende fazer." },
  { n: "02", titulo: "Analiso a documentação", texto: "Matrícula, escritura, contrato e cadastro da prefeitura." },
  { n: "03", titulo: "Explico o caminho", texto: "Os próximos passos, com clareza, pra você decidir com segurança." },
];
