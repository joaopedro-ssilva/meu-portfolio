// Os dados do João. É só preencher aqui que o site inteiro muda.
export const eu = {
  nome: "João Pedro",
  instagram: "joaopedro.ssilvaa", // só o nome, sem @
  whatsapp: "5553991282947", // com DDI e DDD, só números
  linkedin: "joaopedro-ssilva", // o final do endereço: linkedin.com/in/ESSE-PEDAÇO
  email: "jpsx.silva@gmail.com", // por enquanto. O do domínio é contato@joaopedrossilva.com.br
  github: "joaopedro-ssilva",
};
// Rascunho: contato vazio aparece avisando o que falta. Em false, o que estiver vazio some.
export const RASCUNHO = false;
const fone = (n) => n.replace(/^55(\d\d)(\d{4,5})(\d{4})$/, "($1) $2-$3");
export const zap = (recado) => `https://wa.me/${eu.whatsapp}?text=${encodeURIComponent(recado)}`;
export const contatos = [
  { nome: "WhatsApp", url: eu.whatsapp && zap("Oi, João!"), linha: fone(eu.whatsapp), falta: "falta o teu número" },
  { nome: "Instagram", url: eu.instagram && `https://instagram.com/${eu.instagram}`, linha: "@" + eu.instagram, falta: "falta o teu @" },
  { nome: "LinkedIn", url: eu.linkedin && `https://www.linkedin.com/in/${eu.linkedin}`, linha: eu.linkedin, falta: "falta o teu link" },
  { nome: "E-mail", url: eu.email && `mailto:${eu.email}`, linha: eu.email, falta: "falta o teu e-mail" },
  { nome: "GitHub", url: eu.github && `https://github.com/${eu.github}`, linha: eu.github, falta: "falta o teu usuário" },
].filter((c) => c.url || RASCUNHO);
export const REPO = `https://github.com/${eu.github}/`, DIRETORIA = REPO + "DiretorIA";

// Sobre mim. "conto" é a frase grande, um item por parágrafo
export const sobre = {
  id: "sobre", nome: "Sobre mim", curto: "Sobre", forte: "Minha cabeça tem quatro abas abertas.",
  conto: ["Sou designer, editor de vídeo e programador.", "Também sou entusiasta de IA: gosto de estar por dentro das novidades e compartilhar com todos."],
  // o fun fact do cartão com a foto. Entre colchetes, as palavras que acendem, na ordem dos desenhos (partes/Fora.jsx)
  fun: { nome: "Fun fact", frases: ["Gosto de atividade física: [corrida], [academia] e [basquete]. Já corri 21\u00a0km.", "Meu principal hobby é [jogar jogos] e [criar coisas novas]."] },
  fatos: [
    ["Pra festa", "A arte tem que dar vontade de estar lá."],
    ["Pra empresa", "Tem que passar confiança."],
    ["Já fiz pra", "South Prod, Produtora Zeta, La Noche Latina, Praieiro e Biig Studio."],
    ["Com dados", "Estágio em engenharia de dados na Compass UOL, em 2025."],
    ["Trabalho com", "Photoshop, After Effects, Python, SQL e React."],
  ],
};
