// Os trabalhos. "medida" é a de verdade: a do arquivo no que é pra tela, a do papel ou do tecido no que foi impresso.
import { DIRETORIA, REPO } from "./eu.js";

const imagem = (pasta, id, forma, nome, de, medida) => ({ tipo: "imagem", id, src: `./${pasta}/${id}.webp`, grande: `./${pasta}/g/${id}.webp`, forma, nome, de, medida, curta: medida });
// "em" é o segundo da prévia que virou capa (o vídeo começa nele, sem pulo) e "seg" é a duração do inteiro
const video = (id, em, nome, de, seg) => ({ tipo: "video", id, src: `./videos/${id}-previa.mp4`, capa: `./videos/${id}.webp`, grande: `./videos/${id}.mp4`, forma: 9 / 16, nome, de, medida: `1080 × 1920, ${seg} s`, curta: `${seg} s`, em });
const POST = 4 / 5, STORY = 9 / 16;

const o = {
  bandeira: imagem("design", "bandeira", 3000 / 1977, "Bandeira", "La Noche Latina", "2,20 × 1,45 m"),
  cracha: imagem("design", "cracha", 1417 / 2173, "Crachá", "La Noche Latina", "54 × 86 mm"),
  trios: imagem("design", "dois-trios", POST, "Dois trios", "Praieiro, 10 anos", "1080 × 1350"),
  cardapio: imagem("design", "cardapio", 3508 / 4962, "Cardápio", "La Noche Latina", "297 × 420 mm"),
  // as da pasta trabalhos/ (arte/trabalhos.mjs)
  ferias: imagem("design", "ferias", POST, "De férias com a South", "South Prod", "2160 × 2700"),
  lastnight: imagem("design", "last-night", POST, "Lançamento", "The Last Night", "4320 × 5400"),
  beats: imagem("design", "open-beats", STORY, "Open Beats", "The Last Night", "2160 × 3840"),
  save: imagem("design", "noche", POST, "Save the date", "La Noche Latina", "1080 × 1350"),
  ressaca: imagem("design", "ressaca", STORY, "Ressaca Julina", "Produtora Zeta", "1080 × 1920"),
  despedida: imagem("design", "despedida", STORY, "Despedida", "Guimarães", "1080 × 1920"),
  zoovet: imagem("design", "zoovet", STORY, "Vendas abertas", "Meio Zoovet", "3240 × 5760"),
  agosto: imagem("design", "agosto", POST, "Agenda de agosto", "DJ Wandec", "1080 × 1350"),
  biigcarrossel: imagem("design", "biig-carrossel", POST, "Carrossel", "Biig Studio", "1080 × 1350"),
  flashlineup: imagem("design", "flash-lineup", POST, "Line-up", "Flashback", "1080 × 1350"),
  flashhoje: imagem("design", "flash-hoje", STORY, "É hoje", "Flashback", "1080 × 1920"),
  // "gira": anda sozinho enquanto está na tela, sem esperar o cursor
  abada: { tipo: "video", gira: true, id: "abada-gira", src: "./design/abada-gira-previa.mp4", capa: "./design/abada-gira.webp", grande: "./design/abada-gira.mp4", forma: POST, nome: "Abadá", de: "Praieiro, 10 anos", medida: "3D, 2160 × 2700", curta: "3D", em: 0 },
  lineup: imagem("design", "lineup", POST, "Line-up", "La Noche Latina", "1080 × 1350"),

  night: video("the-last-night", 7.3, "É hoje", "The Last Night", 37),
  ia_passar: video("voce-ia-passar", 1.6, "Você ia passar", "Meu perfil", 36),
  guimaraes: video("guimaraes", 2.4, "Guimarães", "La Noche Latina", 22),
  sete: video("sete", 3.4, "Sete mudanças", "Meu perfil", 60),
  praieiro: video("praieiro", 7, "Guimarães", "Praieiro, 10 anos", 34),
  biig: video("biig", 6.4, "A Biig faz o seu site", "Biig Studio", 30),
  vlineup: video("lineup", 0, "Line-up", "La Noche Latina", 15),
  caso: video("caso", 0.9, "Caso encerrado", "Meu perfil", 46),
  outubro: video("outubro", 5.9, "October Dates", "DJ Wandec", 25),
  verano: video("verano", 7.2, "Edición Verano", "La Noche Latina", 15),
  cubo: { ...video("cubo", 1.45, "Cubo de vidro", "DJ Wandec", 10), forma: 16 / 9, medida: "1920 × 1080, 10 s" },
  vez: video("vez-da-ia", 6.2, "A vez da IA", "Meu perfil", 42),
  roxo: video("wandec-roxo", 2.2, "Wandec", "La Noche Latina", 22),
  noche: video("la-noche", 4.4, "É hoje", "La Noche Latina", 22),

  camarim: { tipo: "video", id: "camarim", src: "./ia/camarim.mp4", capa: "./ia/camarim.webp", grande: "./ia/camarim.mp4", forma: 1200 / 674, nome: "Camarim", de: "gestão pra quem produz festa", medida: "Next.js, TypeScript e PostgreSQL", curta: "abrir", em: 0, liga: "https://www.appcamarim.com.br/" },
  dayup: { ...imagem("ia", "dayup", 515 / 734, "Day UP", "app de rotina", "React, FastAPI e PostgreSQL"), curta: "código", liga: REPO + "DayUP" },
  jogo: { tipo: "video", id: "jogo", src: "./ia/jogo.mp4", capa: "./ia/jogo.webp", grande: "./ia/jogo.mp4", forma: 936 / 900, nome: "ADSClicker", de: "jogo do meu curso", medida: "Next.js, TypeScript e PostgreSQL", curta: "jogar", em: 0, liga: "https://adsclicker.biigstudio.com.br" },
  dados: { tipo: "dados", id: "dados", forma: 2.2, nome: "Data lake na AWS", de: "estágio em engenharia de dados, Compass UOL", curta: "2025" },
  codigo: { tipo: "codigo", id: "codigo", forma: 1.16, nome: "Esse site", de: "o cursor é desenhado na hora", medida: "código", curta: "ao vivo" },
  colinas: { tipo: "video", id: "colinas", src: "./ia/colinas.mp4", capa: "./ia/colinas.webp", grande: "./ia/colinas.mp4", forma: 720 / 800, nome: "Site das colinas", de: "3D pra atravessar", medida: "gravado do site rodando", curta: "site", em: 0 },
  diretoria: { tipo: "video", id: "diretoria", src: "./ia/diretoria.mp4", capa: "./ia/diretoria.webp", grande: "./ia/diretoria.mp4", forma: 846 / 984, nome: "DiretorIA", de: "vídeo com IA, em português", medida: "aberto no GitHub", curta: "GitHub", em: 0, liga: DIRETORIA },
};

// Marketing: um trabalho só com as quatro habilidades. "em" é o segundo em que cada uma entra no vídeo (sai do arte/juntos.mjs)
export const juntos = {
  obra: o.night, src: "./videos/juntos.mp4", capa: "./videos/juntos.webp",
  partes: [
    { nome: "Design", em: 0, diz: "A letra, a cor e a luz da festa." },
    { nome: "Motion", em: 4.5, diz: "Cada letra entra na sua vez." },
    { nome: "Edição", em: 9.83, diz: "Filmagem de verdade, cortada na batida." },
    { nome: "IA", em: 15.17, diz: "Pra automatizar os seus trabalhos e atendimentos." },
  ],
};

// o caminho de uma festa, na página do Marketing. Só o que aconteceu, sem número inventado
export const caminho = "E esse foi o caminho de uma festa, do primeiro aviso até o dia.";
const passo = (p, porque, x) => ({ ...x, passo: p, porque });
const passos = [
  passo("Avisa", "Vendas abertas. Primeiro todo mundo precisa saber que existe.", imagem("trafego", "vendas", STORY, "Vendas abertas", "The Last Night", "1080 × 1920")),
  passo("Anuncia", "O flyer vira vídeo, com o lugar do botão de compra já guardado.", video("trafego", 0, "Anúncio em vídeo", "The Last Night", 15)),
  passo("Dá um motivo", "Open de Beats até 00h30: um motivo pra chegar cedo.", imagem("trafego", "beats", STORY, "Open Beats", "The Last Night", "1080 × 1920")),
  passo("Aperta", "O mapa mostra o que já esgotou. Quem estava pensando decide.", imagem("trafego", "camarotes", STORY, "Camarotes esgotados", "The Last Night", "1080 × 1920")),
  passo("Chama", "No dia, duas palavras: é hoje.", o.night),
];

// Tecnologia. O Camarim é o destaque. O sistema da concessionária aparece só em texto
const SISTEMAS = { nome: "Sistemas", diz: "Do pedido até ficar no ar: tela, regra, banco e servidor.", linhas: [
  ["Pra concessionária", "CRM, ERP e nota fiscal no mesmo sistema. O pedido chega no WhatsApp e um agente de IA já faz a alteração."],
  ["Pra rotina", "O Day UP é um app que dá uma nota pro seu dia.", REPO + "DayUP"],
] };
const DADOS = { nome: "Dados", diz: "O dado chega bagunçado. Eu limpo, organizo e deixo pronto pra responder pergunta." };
const IA = { nome: "IA e código", diz: "A IA digita. Quem escolhe sou eu." };

// feed (4:5) e story (9:16) se revezam de lugar em cada fileira, e as cores também
const DESIGN = {
  larga: [[o.ferias, o.lastnight, o.flashhoje], [o.despedida, o.abada, o.biigcarrossel], [o.agosto, o.ressaca, o.save], [o.zoovet, o.flashlineup, o.beats]],
  fina: [[o.ferias, o.flashhoje], [o.despedida, o.lastnight], [o.abada, o.biigcarrossel], [o.ressaca, o.agosto], [o.save, o.zoovet], [o.beats, o.flashlineup]],
};
const MOTION = {
  larga: [[o.vez, o.outubro, o.verano, o.ia_passar], [o.cubo, o.night], [o.guimaraes, o.sete, o.praieiro, o.biig]],
  fina: [[o.vez, o.ia_passar], [o.outubro, o.verano], [o.cubo], [o.night, o.sete]],
};

// O que aparece em cada aba, em fileiras. "larga" é computador, "fina" é celular e "media" é tablet (sem ela, vale a larga). Na mesma fileira tudo fica da mesma altura.
export const parede = {
  // as preferidas do João ficam todas na página inicial. "Ver tudo" repete e soma as outras
  design: { ...DESIGN, tudo: { larga: [...DESIGN.larga, [o.bandeira, o.cracha], [o.trios, o.cardapio, o.lineup]], fina: [...DESIGN.fina, [o.bandeira], [o.cracha, o.trios], [o.cardapio, o.lineup]] } },
  motion: { ...MOTION, tudo: { larga: [...MOTION.larga, [o.caso, o.vlineup, o.noche, o.roxo]], fina: [...MOTION.fina, [o.guimaraes, o.praieiro], [o.biig, o.caso], [o.vlineup, o.noche], [o.roxo]] } },
  // tecnologia vem em blocos: cada um tem título, fileiras e, se precisar, linhas de texto (o que não dá pra mostrar em imagem)
  ia: {
    blocos: [
      { ...SISTEMAS, larga: [[o.camarim, o.jogo]], fina: [[o.camarim], [o.jogo]] },
      { ...DADOS, larga: [[o.dados]], fina: [[o.dados]] },
      { ...IA, larga: [[o.codigo, o.diretoria]], fina: [[o.codigo], [o.diretoria]] },
    ],
    tudo: { blocos: [
      { ...SISTEMAS, larga: [[o.camarim], [o.jogo, o.dayup]], fina: [[o.camarim], [o.jogo], [o.dayup]], linhas: [["Pra produtora de festa", "No Camarim, o dinheiro de cada evento fica num lugar só. Cada produtora entra e vê só o que é dela."], SISTEMAS.linhas[0], ["Pra treinar entrevista", "A IA faz cinco perguntas, lê as respostas e fecha com uma nota.", REPO + "simulator-entrevista-llm"]] },
      { ...DADOS, larga: [[o.dados]], fina: [[o.dados]], linhas: [["Entra", "Milhões de registros, guardados do jeito que chegaram."], ["Organiza", "Python e PySpark limpam, completam e põem tudo no mesmo formato."], ["Responde", "SQL confere cada etapa, e o painel mostra."]] },
      { ...IA, larga: [[o.codigo, o.colinas], [o.diretoria, o.vez, o.ia_passar]], media: [[o.codigo], [o.colinas, o.diretoria], [o.vez, o.ia_passar]], fina: [[o.codigo], [o.colinas], [o.diretoria], [o.vez, o.ia_passar]] },
      { nome: "O que eu uso", linhas: [["Na tela", "React, Next.js e TypeScript"], ["Por trás", "Python, FastAPI e Node.js"], ["Nos dados", "SQL, PostgreSQL, Redis e PySpark"], ["No ar", "Docker, AWS e GitHub Actions"]] },
    ] },
  },
  marketing: { larga: [passos], fina: [passos] },
};
