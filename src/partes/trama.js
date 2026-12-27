// Uma imagem impressa ao vivo. Cada aba tem o seu jeito de desenhar:
// 0 ponto (design), 1 linha que anda (motion), 2 letra de código (IA), 3 barra de gráfico (marketing), 4 a imagem lisa.
// Na abertura é a foto do João dentro da moldura; no cartão do código é o cursor. O rosto é sempre a mesma foto: só muda a trama por cima.
// Cada jeito é um programa pequeno na placa de vídeo. Num programa só, a primeira visita ficava 2 segundos parada.
import { CORES } from "../dados/abas.js";
import { calmo } from "../relogio.js";

const VERTICE = `#version 300 es
void main() { vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(p, 0., 1.); }`;

const COMUM = `#version 300 es
precision highp float;
uniform sampler2D uFoto, uLetras;
uniform vec2 uTela, uCentro, uFoco, uDesvio; // uDesvio: em que ponto da foto está o canto da janela. A trama fica presa na foto, não na janela
uniform vec4 uCaixa;           // onde a foto cai, em px: x, y, largura, altura
uniform float uD, uT, uDiam, uPasso, uGiro, uReto, uVira, uTinta, uLonge, uLarg; // uReto gira letra e barra, que nascem retas
uniform int uLado;             // 0 a janela toda, 1 só o que já virou, -1 só o que ainda não virou
uniform vec3 uDisco, uMeio, uForte;
out vec4 cor;

float acaso(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
mat2 gira(float a) { float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
float borda(float d) { return smoothstep(.7 * uD, -.7 * uD, d); }

vec4 foto(vec2 p, float passo) {
  vec2 u = (p - uCaixa.xy) / uCaixa.zw; if (u.x < 0. || u.y < 0. || u.x > 1.) return vec4(0.);
  if (u.y > 1.) return vec4(0.);
  return textureLod(uFoto, u, max(0., log2(passo / uCaixa.z * uLarg) - .3));
}
vec4 sobre(vec4 c, vec3 t, float a) { return vec4(mix(c.rgb, t, a), a + c.a * (1. - a)); }
`;

// o que as quatro tramas usam
const TINTA = `
float claro(vec4 f) { return clamp((dot(f.rgb, vec3(.34, .5, .16)) / max(f.a, .01) - .02) / .72, 0., 1.); }
// quanto de tinta pede este ponto. O contraste local segura olho, bigode e boca
float escuro(vec2 p, float passo) {
  vec4 f = foto(p, passo * .8), g = foto(p, passo * 7.); float l = claro(f), v = claro(g);
  l = clamp(l + (l - v) * .95, 0., 1.);
  float chega = smoothstep(0., .35, uTinta * 1.5 - distance(p, uCentro) / uDiam - acaso(floor(p / uPasso)) * .22);
  return f.a * (1. - pow(l, .8)) * chega;
}
`;

const PONTOS = `
float chapa(vec2 p, float a, float passo, int qual) {
  mat2 R = gira(a); vec2 q = R * p / passo, b = floor(q); float v = 0.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
    vec2 m = (b + vec2(x, y) + .5) * passo * R; float e = escuro(m, passo);
    e = qual == 0 ? clamp(e * 1.02 - .03, 0., 1.) : smoothstep(.62, 1., e);
    float r = passo * .74 * sqrt(e); if (e > .004) v = max(v, borda(distance(p, m) - r));
  } return v;
}
vec2 pontos(vec2 p) { return vec2(chapa(p, uGiro, uPasso, 0), chapa(p + vec2(2., -1.5) * uD, uGiro + .67, uPasso, 1)); }
`;

const LINHAS = `
vec2 linhas(vec2 p) {
  float ps = uPasso * 1.2; mat2 R = gira(uGiro - .62); vec2 q = R * (p - uCentro);
  float onda = sin(q.x / ps * .34 + uT * 1.5) * .5 + sin(q.x / ps * .13 - uT * .8) * .8;
  float y = q.y / ps + onda, i = floor(y) + .5, longe = abs(y - i) * ps;
  float e = escuro(vec2(q.x, (i - onda) * ps) * R + uCentro, ps);
  return vec2(borda(longe - ps * .53 * clamp(e * 1.08 - .05, 0., 1.)) * step(.02, e), borda(longe - ps * .53 * smoothstep(.56, .98, e)) * step(.57, e));
}
`;

const BARRAS = `
vec2 barras(vec2 p) {
  mat2 R = gira(uReto); vec2 ce = vec2(.98, 1.8) * uPasso, k = R * (p - uCentro) / ce, i = floor(k), f = k - i; float e = escuro((i + vec2(.5, .55)) * ce * R + uCentro, uPasso), r = acaso(i);
  float vivo = 1. + .1 * sin(uT * 1.3 + r * 6.28) * e * (1. - e) * 4., lado = abs(f.x - .5) * ce.x - ce.x * .4;
  float a = clamp(e * 1.06 - .02, 0., 1.) * vivo, b = smoothstep(.55, .98, e) * vivo;
  return vec2(borda(lado) * borda((1. - a - f.y) * ce.y) * step(.03, a), borda(lado) * borda((1. - b - f.y) * ce.y) * step(.03, b));
}
`;

const LETRAS = `
// aqui é ao contrário: letra clara no fundo escuro, então quem manda é a luz
vec2 letras(vec2 p) {
  mat2 R = gira(uReto); vec2 ce = vec2(.68, 1.02) * uPasso * 1.3, q = R * (p - uCentro) / ce, i = floor(q), m = (i + .5) * ce * R + uCentro, f = q - i;
  float a = foto(m, ce.x).a, luz = clamp(a - escuro(m, ce.x), 0., 1.) * smoothstep(0., .3, uTinta * 1.5 - distance(p, uCentro) / uDiam);
  luz = a * clamp(pow(luz, 1.9) * .98 + .07 + .16 * smoothstep(.16, 0., abs(fract(m.y / uDiam * .7 - uT * .07 + acaso(i.xx) * .16) - .5)), 0., 1.) * step(.01, uTinta);
  float n = floor(clamp(luz, 0., .999) * 14.); return vec2(mix(texture(uLetras, vec2((n + clamp(f.x, .02, .98)) / 14., f.y)).r, min(1., luz * 1.3), step(uPasso, 3. * uD)) * step(.05, a), luz); // miúda demais pra ler, a letra vira só luz
}
`;

// o corpo é igual em todos: a chapa de cor com grão, e a trama por cima
const corpo = (miolo) => `
void main() {
  vec2 p = vec2(gl_FragCoord.x, uTela.y - gl_FragCoord.y) + uDesvio; float w = borda(distance(p, uFoco) - uVira * uLonge), peso = uLado == 0 ? 1. : uLado > 0 ? w : 1. - w;
  if (peso < .001) { cor = vec4(0.); return; }
  float gp = max(1., floor(uD)), g = acaso(floor(p / gp)), n = .94 + .06 * acaso(floor(p / gp / 2.) + 7.); vec4 c = vec4(uDisco * (.982 + .036 * g), 1.);
  ${miolo}
  cor = c * peso;
}`;
const trama = (qual) => corpo(`vec2 t = ${qual}(p); c = sobre(c, uMeio, t.x * n); c = sobre(c, uForte, t.y * n);`);

// na ordem das abas, e no fim a imagem lisa
const PIXEL = [
  COMUM + TINTA + PONTOS + trama("pontos"), COMUM + TINTA + LINHAS + trama("linhas"),
  COMUM + TINTA + LETRAS + corpo("vec2 l = letras(p); c = sobre(c, mix(uMeio, uForte, smoothstep(.2, .85, l.y)), l.x);"),
  COMUM + TINTA + BARRAS + trama("barras"), COMUM + corpo("vec4 f = foto(p, 1.); c = f + c * (1. - f.a);"),
];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

// as letras do código, da mais vazia pra mais cheia
const GLIFOS = " .:~=+/x{}%#&@";
function atlas() {
  const a = 40, h = 60, k = Object.assign(document.createElement("canvas"), { width: a * GLIFOS.length, height: h }), x = k.getContext("2d");
  x.fillStyle = "#000"; x.fillRect(0, 0, k.width, h); x.fillStyle = "#fff"; x.font = `${h * 0.98}px "Departure Mono"`; x.textAlign = "center"; x.textBaseline = "alphabetic";
  [...GLIFOS].forEach((c, i) => x.fillText(c, (i + 0.5) * a, h * 0.8)); return k;
}

// nasce: o jeito que precisa estar pronto primeiro. Os outros são montados logo depois, sem pressa. fonte: um endereço de imagem ou um canvas já desenhado. escura: a mesma imagem noutro tom, pras tramas de tinta
export async function fazTrama(canvas, { fonte, escura, nasce = 0 }) {
  const g = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: false }); if (!g || g.isContextLost()) return null;
  const junto = g.getExtension("KHR_parallel_shader_compile"), ps = [], vindo = [], frios = []; let fechou = false;
  const monta = (i) => (vindo[i] ??= new Promise((ok, falha) => {
    const P = g.createProgram(), hs = [[g.VERTEX_SHADER, VERTICE], [g.FRAGMENT_SHADER, PIXEL[i]]].map(([t, s]) => { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(P, h); return h; }); g.linkProgram(P);
    const ve = () => { if (fechou || g.isContextLost()) return falha(); if (junto && !g.getProgramParameter(P, junto.COMPLETION_STATUS_KHR)) return setTimeout(ve, 8); if (!g.getProgramParameter(P, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(P), ...hs.map((h) => g.getShaderInfoLog(h))); return falha(); } ps[i] = { P, L: {} }; frios.push(i); ok(); }; junto ? setTimeout(ve, 8) : ve();
  }));
  let img = fonte; if (typeof fonte === "string") { img = new Image(); img.src = fonte; } await Promise.all([monta(nasce), img.decode?.(), document.fonts.load('60px "Departure Mono"', GLIFOS)]);
  const textura = (n, de, mip) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, mip); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, de); if (mip) g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); };
  textura(0, img, true); textura(1, atlas(), false); if (escura) textura(2, escura, true); const tintas = CORES.map((c) => [hex(c.disco), hex(c.meio), hex(c.forte)]);
  setTimeout(async () => { for (const i of [0, 1, 2, 3, 4]) if (!fechou) await monta(i).catch(() => {}); }, 1200);

  // tudo aqui é medido em px do canvas; quem chama fala em px da página
  const e = { de: nasce, para: nasce, vira: 1, foco: [0, 0], tinta: 0, passo: 8, giro: 0.38, reto: 0, desvio: [0, 0], ve: null, sujo: true }; let d = 1, caixa = [0, 0, 1, 1], centro = [0, 0], quer = nasce, pronta = false;
  const passa = (i, lado, t) => {
    const { P, L } = ps[i], u = (n, ...v) => { if (!(n in L)) L[n] = g.getUniformLocation(P, n); if (L[n]) g[`uniform${v.length}f`](L[n], ...v); }, ui = (n, v) => { if (!(n in L)) L[n] = g.getUniformLocation(P, n); if (L[n]) g.uniform1i(L[n], v); }, [disco, meio, forte] = tintas[i]; g.useProgram(P);
    ui("uFoto", escura && i !== 2 ? 2 : 0); ui("uLetras", 1); ui("uLado", lado); u("uTela", canvas.width, canvas.height); u("uDesvio", e.desvio[0] * d, e.desvio[1] * d); u("uD", d); u("uDiam", caixa[2] / 1.56); u("uCentro", ...centro); u("uCaixa", ...caixa); u("uLarg", img.width); u("uDisco", ...disco); u("uMeio", ...meio); u("uForte", ...forte);
    u("uVira", e.vira); u("uLonge", Math.hypot(canvas.width, canvas.height) * 1.02); u("uFoco", e.foco[0] * d, e.foco[1] * d); u("uTinta", e.tinta); u("uT", t); u("uPasso", e.passo * d); u("uGiro", e.giro); u("uReto", e.reto); g.drawArrays(g.TRIANGLES, 0, 3);
  };
  const trama = {
    estado: e,
    // a janela é o canvas, e a foto pode ser maior que ela. meio: de onde a tinta nasce, em fração da foto
    tamanho(larg, alto, foto, meio = [0.5, 0.5], dens = Math.min(devicePixelRatio, 2)) {
      d = dens; const w = Math.ceil(larg * d), h = Math.ceil(alto * d); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; g.viewport(0, 0, w, h); }
      caixa = foto.map((v) => v * d); centro = [caixa[0] + caixa[2] * meio[0], caixa[1] + caixa[3] * meio[1]]; pronta = true; e.sujo = true;
    },
    // se o jeito pedido ainda não ficou pronto, espera ele e só então vira
    modo(n, foco) { quer = n; if (n === e.para) return; if (!ps[n]) { monta(n).then(() => quer === n && trama.modo(n, foco), () => {}); return; } e.de = e.vira > 0.5 ? e.para : e.de; e.para = n; e.vira = calmo ? 1 : 0; if (foco) e.foco = foco; e.sujo = true; },
    // sempre em movimento? linha, letra e barra andam; ponto e imagem lisa param
    anda: () => e.sujo || frios.length > 0 || e.vira < 1 || [1, 2, 3].includes(e.para),
    quadro(t) {
      if (!pronta || !ps[e.para] || g.isContextLost()) return; e.sujo = false; g.disable(g.SCISSOR_TEST);
      // a primeira vez que a placa usa um programa custa caro: cada um estreia escondido, num ponto só, um por quadro
      if (frios.length) { const i = frios.shift(); g.enable(g.SCISSOR_TEST); g.scissor(0, 0, 1, 1); for (const mistura of [true, false]) { mistura ? g.enable(g.BLEND) : g.disable(g.BLEND); g.blendFunc(g.ONE, g.ONE); passa(i, 0, t); } g.disable(g.SCISSOR_TEST); e.sujo = frios.length > 0; } g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      // só pinta o pedaço que a moldura mostra
      if (e.ve) { const w = Math.ceil(e.ve[0] * d) + 1, h = Math.ceil(e.ve[1] * d) + 1; g.enable(g.SCISSOR_TEST); g.scissor(0, Math.max(0, canvas.height - h), w, h); }
      // virando: o jeito que sai e o que entra se somam, cada um com a sua parte
      if (e.vira < 1 && ps[e.de]) { g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); passa(e.de, -1, t); passa(e.para, 1, t); } else { g.disable(g.BLEND); passa(e.para, 0, t); }
    },
    fecha() { fechou = true; g.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
  return trama;
}
