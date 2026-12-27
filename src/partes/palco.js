// O palco: o cursor João, que atravessa a página inteira.
// Na abertura ele segura a moldura em cima da foto, e dentro dela a foto vira a trama da palavra da vez. Descendo, ele escolhe um trabalho de cada vez e termina nos contatos.
// Verde é sempre a mão dele. Só na folha do Marketing, que é toda verde, ela fica preta.
import { fazTrama } from "./trama.js";
import { anda, calmo, dedo, limita, segue, suave } from "../relogio.js";

export const mao = { puxa: 0, fala: "" }; // quanto o cursor anda junto com o número do código, e o que ele diz
// onde a moldura para em cada palavra, em fração da foto: x, y, largura, altura. Sempre sobra metade do rosto de verdade
const LUGARES = [[0.5, 0.13, 0.42, 0.4], [0.13, 0.2, 0.4, 0.37], [0.2, 0.2, 0.66, 0.235], [0.3, 0.41, 0.56, 0.275]], MEIO = [0.535, 0.372], MAIOR = [0.68, 0.42];

export function ligaPalco({ palco, joao, fala }, jeito, avisa) {
  const raiz = document.documentElement, acha = (s) => document.querySelector(s), e = { x: 0, y: 0, vivo: false };
  let F = null, secs = [], tira = null, H = 1, W = 1, faixa = 64, y1 = 1, y2 = 1e9, y3 = 1e9, antes = "", grudado = false, faseAntes = "", fino = false, fechou = false, relogio = 0;

  const mede = () => {
    const y = scrollY; H = palco.clientHeight; W = raiz.clientWidth; faixa = parseFloat(getComputedStyle(raiz).getPropertyValue("--faixa")); fino = getComputedStyle(raiz).getPropertyValue("--fina").trim() === "1"; if (jeito.current.rota >= 0) return;
    const r = acha(".retrato").getBoundingClientRect(), alto = acha(".fim").getBoundingClientRect().top + y; F = { x: r.left, y: r.top + y, w: r.width, h: r.height }; secs = [...document.querySelectorAll(".correr .parte")].map((s) => s.getBoundingClientRect().top + y); y1 = Math.min(H * 0.4, secs[0] * 0.5); y2 = alto - H * 0.55; y3 = alto - H * 0.4;
    { const el = acha(".tira"), c = el.getBoundingClientRect(), trilho = el.firstChild; tira = { x: 0, v: 1, ...tira, el, trilho, w: trilho.firstChild.getBoundingClientRect().width, y: c.top + y, h: c.height }; } encaixa();
  };

  // ---- a moldura em cima da foto
  const janela = acha(".janela"), tela = janela.querySelector("canvas"), m = [0, 0, 0, 0], v = [0, 0, 0, 0]; let k = null, tinta = 0, aberta = false, mouse = null, chegada = null, modoAntes = -1;
  const encaixa = () => { if (!k || !F?.w) return; k.tamanho(F.w * MAIOR[0], F.w * MAIOR[1] * 1.14, [0, 0, F.w, F.h], MEIO); k.estado.passo = Math.max(F.w / 88, 3.7); tela.style.width = F.w * MAIOR[0] + "px"; tela.style.height = F.w * MAIOR[1] * 1.14 + "px"; };
  const cabe = ([x, y, w, h]) => { const dir = W - F.x - (fino ? 100 : 118), esq = 12 - F.x, pe = tira.y - F.y - (fino ? 72 : 104); x = Math.max(x, esq); return [x, Math.min(y, pe - h), Math.max(60, Math.min(w, dir - x)), h]; }; // sobra lugar pro cursor e pro nome dele, dos lados e em cima da faixa
  const alvoDaMoldura = (t, y) => {
    if (mouse?.ate && t > mouse.ate) mouse = null; const { w, h } = F, l = LUGARES[jeito.current.modo];
    if (mouse) { const mw = w * 0.38, mh = h * 0.32, x = mouse.x - F.x, my = mouse.y + y - F.y; return cabe([limita(x - mw / 2, -w * 0.03, w * 1.03 - mw), limita(my - mh / 2, -h * 0.02, h * 0.8 - mh), mw, mh]); }
    return cabe([l[0] * w, l[1] * h, l[2] * w, l[3] * h]);
  };
  const moldura = (t, dt, y) => {
    const q = alvoDaMoldura(t, y), forca = mouse ? 120 : 30; if (!aberta) { q[2] = q[3] = 0; m[0] = q[0]; m[1] = q[1]; }
    for (let i = 0; i < 4; i++) { if (calmo) { m[i] = q[i]; continue; } v[i] += (forca * (q[i] - m[i]) - 2 * Math.sqrt(forca) * v[i]) * dt; m[i] += v[i] * dt; }
    const [x, my, w, h] = m; estilo(janela, `translate3d(${x.toFixed(2)}px, ${my.toFixed(2)}px, 0)`); const tam = `${Math.max(0, w).toFixed(1)}px ${Math.max(0, h).toFixed(1)}px`; if (janela.dataset.tam !== tam) { janela.dataset.tam = tam; [janela.style.width, janela.style.height] = tam.split(" "); } janela.classList.toggle("on", w > 3);
    if (!k || w < 2) return; const c = k.estado, { modo } = jeito.current; if (modo !== modoAntes) { modoAntes = modo; k.modo(modo, [x + w, my + h]); }
    if (c.desvio[0] !== x || c.desvio[1] !== my || c.ve?.[0] !== w || c.ve?.[1] !== h) { c.desvio = [x, my]; c.ve = [w, h]; c.sujo = true; } if (tinta < 1) { tinta = calmo ? 1 : Math.min(1, tinta + dt / 0.9); c.tinta = tinta; c.sujo = true; }
    relogio += dt; if (c.vira < 1) c.vira = Math.min(1, c.vira + dt / 1.1); if (k.anda()) { const g = c.vira; c.vira = suave(g); k.quadro(calmo ? 0 : relogio); c.vira = g; }
  };
  // o mouse em cima da foto leva a moldura; no celular, o toque
  const naFoto = (ev) => { if (!F || jeito.current.rota >= 0) return false; const x = ev.clientX - F.x, y = ev.clientY + scrollY - F.y; return x > 0 && x < F.w && y > 0 && y < F.h * 0.83 && ev.clientY > faixa && !ev.target.closest?.(".diz, .faixa, .visor, .tira"); };
  const mexe = (ev) => { if (ev.pointerType !== "mouse") return; mouse = naFoto(ev) ? { x: ev.clientX, y: ev.clientY } : null; }, bate = (ev) => { if (ev.pointerType !== "mouse" && naFoto(ev)) mouse = { x: ev.clientX, y: ev.clientY, ate: performance.now() / 1000 + 5 }; }, sai = (ev) => { if (ev.pointerType === "mouse") mouse = null; };

  // ---- o trabalho da vez: um só, o que o mouse aponta ou o próximo da fila
  let obra = null, chegando = false, emCima = null, soltou = 0, troca = 0, olhou = 0, rolou = 0, yAntes = -1;
  const para = (el) => { if (!el) return; delete el.dataset.mao; el.querySelector("video:not([data-gira])")?.pause(); };
  const toca = (el) => { el.dataset.mao = 1; el.dispatchEvent(new CustomEvent("mao")); const f = el.querySelector("video:not([data-gira])"); if (!f || calmo) return; if (!f.src) { f.src = f.dataset.src; f.addEventListener("loadedmetadata", () => { const em = +f.dataset.em; if (em) f.currentTime = em; }, { once: true }); f.addEventListener("playing", () => f.classList.add("on"), { once: true }); } f.play().catch(() => {}); };
  const poe = (el, t) => { if (el === obra) return; para(obra); obra = el; chegando = !!el; troca = t + (el?.querySelector("video") ? 6 : 4.2); };
  const escolhe = (t, parte) => {
    const os = [...document.querySelectorAll((jeito.current.rota >= 0 ? ".pagina" : `.correr .parte[data-i="${parte}"]`) + " [data-obra]")], quanto = (o) => { const r = o.getBoundingClientRect(); return (Math.min(r.bottom, H) - Math.max(r.top, faixa)) / Math.min(r.height, H - faixa); };
    if (emCima?.isConnected && os.includes(emCima)) return poe(emCima, t);
    const vs = os.filter((o) => quanto(o) > 0.6); if (!vs.length) return poe(null, t); const i = vs.indexOf(obra), parado = t - rolou > 0.5;
    if (i >= 0 && (t < troca || calmo || !parado || obra.contains(document.activeElement))) return;
    if (i >= 0) { troca = t + 4.2; return vs.length > 1 && poe(vs[(i + 1) % vs.length], t); }
    const c = vs.find((o) => o.querySelector("[data-novo]")); if (c) return poe(c, t); const meio = (o) => { const r = o.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - H * 0.5) + r.left * 0.05; }; poe(vs.reduce((a, b) => (meio(b) < meio(a) ? b : a)), t);
  };
  const passou = (ev) => { if (ev.pointerType !== "mouse") return; const el = ev.target.closest?.("[data-obra]"); if (el) { emCima = el; soltou = 0; } else if (emCima && !soltou) soltou = performance.now() / 1000; };

  // ---- a faixa preta: anda devagar, a rolagem empurra e o mouse em cima segura.
  const passa = (y, dy, dt) => {
    const f = tira; if (calmo || !f.w || f.y > y + H || f.y + f.h < y) return;
    f.v = segue(f.v, dedo || !f.el.matches(":hover") ? 1 : 0, 5, dt); f.x = (((f.x + dt * f.v * (22 + W * 0.018) + limita(dy, -60, 60) * 0.35) % f.w) + f.w) % f.w; estilo(f.trilho, `translate3d(${(-f.x).toFixed(2)}px, 0, 0)`);
  };

  const estilo = (el, t) => { if (el.dataset.t !== t) { el.dataset.t = t; el.style.transform = t; } };
  const abre = () => { aberta = true; chegada = null; raiz.classList.add("chegou"); };
  const quadro = (t, dt) => {
    const y = Math.max(0, scrollY), { rota } = jeito.current; if (rota < 0 && !F) return; if (rota < 0) passa(y, yAntes < 0 ? 0 : y - yAntes, dt); if (y !== yAntes) { rolou = t; yAntes = y; }
    const parte = rota >= 0 ? rota : y < y1 ? -1 : y > y2 ? 5 : secs.reduce((a, s, i) => (y >= s - H * 0.5 ? i : a), 0), fase = rota >= 0 ? "obra" : y < y1 ? "foto" : y < y3 ? "obra" : "contato";
    const estado = JSON.stringify({ parte, rolou: rota >= 0 || y > y1 }); if (estado !== antes) { antes = estado; avisa(JSON.parse(estado)); }

    // a chegada: o João vem de fora, encosta na foto e abre a moldura
    if (chegada && t > chegada.t + 0.85 && (k || chegada.semTela || t > chegada.t + 3)) { abre(); grudado = true; }
    if (rota < 0 && y < F.y + F.h) moldura(t, dt, y);

    // o cursor
    if (soltou && t - soltou > 0.7) { emCima = null; soltou = 0; }
    if (fase === "obra" && t - olhou > 0.12) { olhou = t; if (!raiz.classList.contains("vendo")) escolhe(t, parte); } else if (fase !== "obra" && obra) poe(null, t);
    if (fase !== faseAntes) { faseAntes = fase; grudado = false; }
    let alvo = null, forca = 8, diz = "";
    if (fase === "foto") { alvo = [Math.min(F.x + m[0] + m[2] + 1, W - (fino ? 98 : 116)), F.y - y + m[1] + m[3] + 1]; forca = chegada ? 5.5 : 8; if (chegada && !e.vivo && t > chegada.t) { e.x = alvo[0] + W * (fino ? 0.3 : 0.16); e.y = alvo[1] + H * 0.3; e.vivo = true; } if (chegada && t <= chegada.t) alvo = null; }
    else if (fase === "contato") { const c = acha(".contatos [data-mira]") ?? acha(".contatos > *"), r = c.getBoundingClientRect(), f = document.createRange(); f.selectNodeContents(c.querySelector("b")); const w = f.getBoundingClientRect(); alvo = fino ? [w.right + 6, w.top + 4] : [Math.min(w.right + 22, W - 150), r.top + r.height * 0.42]; forca = 6; diz = "chama aqui"; }
    else if (obra) { const n = obra.querySelector("[data-puxa]"), a = obra.querySelector("[data-mira]"), r = (n ?? a ?? obra).getBoundingClientRect(); alvo = n ? [r.left + r.width * 0.6 + mao.puxa, r.top + r.height * 0.62] : a ? [Math.min(r.right + 14, W - 116), r.top + r.height * 0.2] : [Math.min(r.right - Math.max(114, Math.min(r.width * 0.24, 130)), W - 116), limita(r.bottom - Math.min(r.height * 0.16, 90), faixa + 14, H - 70)]; if (n) { diz = mao.fala; forca = mao.puxa ? 22 : 8; } }
    const some = !alvo || (fino && fase === "obra"); joao.classList.toggle("on", !some); joao.classList.toggle("menor", fase !== "foto"); joao.classList.toggle("preto", fase === "obra" && parte === 3); if (diz) { if (fala.textContent !== diz) fala.textContent = diz; } joao.classList.toggle("fala-on", !!diz && !fino); joao.classList.toggle("mudo", fino && fase === "contato");
    if (alvo) { const d = Math.hypot(alvo[0] - e.x, alvo[1] - e.y); if (fase === "foto" && aberta && d < 6) grudado = true; if (!e.vivo || grudado || calmo) { [e.x, e.y] = alvo; e.vivo = true; } else { e.x = segue(e.x, alvo[0], forca, dt); e.y = segue(e.y, alvo[1], forca, dt); } estilo(joao, `translate3d(${e.x.toFixed(2)}px, ${e.y.toFixed(2)}px, 0)`); if (chegando && (fino || calmo || d < 34 || emCima === obra)) { chegando = false; toca(obra); } }
  };

  mede(); const ro = new ResizeObserver(mede), ouve = [["pointerover", passou], ["pointermove", mexe], ["pointerdown", bate]]; for (const el of [palco, acha(".correr"), acha(".leva"), acha(".retrato")]) ro.observe(el); for (const [n, f] of ouve) addEventListener(n, f); raiz.addEventListener("pointerleave", sai);
  if (calmo || scrollY > 40 || jeito.current.rota >= 0) abre(); else chegada = { t: performance.now() / 1000 + 0.9 };
  const fim = anda(quadro), pronta = () => { raiz.classList.add("pronta"); if (chegada) chegada.t = performance.now() / 1000 + 0.5; }; Promise.race([document.fonts.load('800 40px "Inter Tight"'), new Promise((r) => setTimeout(r, 900))]).then(pronta, pronta);
  const semTela = () => { if (chegada) chegada.semTela = true; }; fazTrama(tela, { fonte: "./eu/retrato.webp" }).then((r) => { if (fechou) return r?.fecha(); if (!r) return semTela(); k = r; encaixa(); }, semTela);
  return { mede, limpa: () => { fechou = true; fim(); ro.disconnect(); for (const [n, f] of ouve) removeEventListener(n, f); raiz.removeEventListener("pointerleave", sai); para(obra); k?.fecha(); }, zera: () => { para(obra); obra = null; emCima = mouse = null; }, topos: () => secs, faixa: () => faixa, canto: () => parseFloat(getComputedStyle(raiz).getPropertyValue("--canto")) };
}
