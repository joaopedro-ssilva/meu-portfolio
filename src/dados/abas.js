// As quatro abas. A ordem aqui é a ordem do site, e o número da aba é o jeito da trama (partes/trama.js).
// O fundo de cada uma mora no estilo.css, em [data-cor].
// "palavra" é como a aba aparece na frase da abertura.
// "falado" dá à aba uma página própria e o botão "Ver tudo de...". Sem ele, entram o "convite" e o botão do WhatsApp, que já abre com o "recado" escrito.
export const abas = [
  { id: "design", nome: "Design", curto: "Design", palavra: "a arte", forte: "Feito pra parar o dedo.", linha: "Flyer, post, cardápio, crachá, bandeira. Se é pra alguém ver, eu desenho.",
    convite: "Tem festa ou lançamento chegando? Me conta a ideia.", recado: "Oi, João! Vi o seu site e quero uma arte." },
  { id: "motion", nome: "Motion design", curto: "Motion", palavra: "o vídeo", forte: "O desenho agora anda.", linha: "Reels, line-up, vinheta e telão de festa. Abre um vídeo pra ver com som.",
    convite: "Quer a sua festa ou a sua marca em vídeo? Me chama.", recado: "Oi, João! Vi o seu site e quero um vídeo." },
  { id: "ia", nome: "IA e tecnologia", curto: "IA", palavra: "o site", falado: "tecnologia", forte: "Da tela até o banco de dados.", linha: "Sistema fullstack, engenharia de dados e site. Faço do começo ao fim, e a IA entra pra ajudar." },
  { id: "marketing", nome: "Marketing", curto: "Marketing", palavra: "o marketing", falado: "marketing", forte: "Aqui tudo se junta.", linha: "Design, motion, edição e IA puxando pro mesmo lado." },
];

// o que passa na faixa preta, no pé da abertura
export const faixa = ["Flyer", "Reels", "Site", "Anúncio", "Sistema", "Cardápio", "Vinheta", "Line-up", "Bandeira", "Telão"];

// chapa, meio-tom e tinta forte de cada jeito da trama. O quinto é a imagem lisa. Papel, preto e um verde só
const VERDE = "#14c658", TINTA = "#0c0b0a";
export const CORES = [
  { disco: VERDE, meio: "#0a8a3a", forte: TINTA },
  { disco: VERDE, meio: "#0a8a3a", forte: TINTA },
  { disco: TINTA, meio: "#14a34a", forte: "#6dffa3" },
  { disco: VERDE, meio: "#0a8a3a", forte: TINTA },
  { disco: VERDE, meio: "#0a8a3a", forte: TINTA },
];
