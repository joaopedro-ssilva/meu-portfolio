// O cartão do código. Os números são de verdade: mexeu, o cursor desenhado ao lado muda na hora.
import { useCallback, useEffect, useRef, useState } from "react";
import { fazTrama } from "./trama.js";
import { mao } from "./palco.js";
import { useEstreito } from "./tela.js";
import { anda, calmo, limita, mistura, suave } from "../relogio.js";

const FEITO = ["pontos", "linhas", "letras", "barras", "nada"], ORDEM = [2, 3, 0, 1, 4], FINO = [7, 10], GROSSO = 20; // no celular a letra em repouso é maior, pra dar pra ler
let jaMostrou = false;

// o cursor do João com luz e volume, só pra servir de molde pra trama. A letra brilha onde é claro e a tinta pega onde é escuro, por isso são dois
function molde(tons) {
  const k = Object.assign(document.createElement("canvas"), { width: 620, height: 880 }), x = k.getContext("2d"), seta = new Path2D("M4 0V150L38 118 57 169 88 155 68 106H116Z"); x.translate(96, 26); x.scale(4.35, 4.35);
  for (let i = 18; i > 0; i--) { x.save(); x.translate(-i * 0.95, i * 0.95); x.fillStyle = `rgb(${18 + i},${18 + i},${18 + i})`; x.fill(seta); x.restore(); }
  const g = x.createLinearGradient(0, 0, 74, 168); tons.forEach((c, i) => g.addColorStop(i / (tons.length - 1), c)); x.fillStyle = g; x.fill(seta); return k;
}

// um número que se arrasta pros lados
function Numero({ valor, de, ate, passo, casas = 0, muda, rotulo, ...resto }) {
  const pega = (e) => { if (e.pointerType === "mouse" && e.button) return; e.preventDefault(); const a = e.currentTarget, x0 = e.clientX, v0 = valor; a.focus({ preventScroll: true }); a.setPointerCapture(e.pointerId); a.classList.add("na-mao"); const move = (m) => muda(limita(v0 + (m.clientX - x0) * passo, de, ate)), solta = () => { a.classList.remove("na-mao"); a.removeEventListener("pointermove", move); a.removeEventListener("pointerup", solta); a.removeEventListener("pointercancel", solta); }; a.addEventListener("pointermove", move); a.addEventListener("pointerup", solta); a.addEventListener("pointercancel", solta); };
  const tecla = (e) => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!s) return; e.preventDefault(); muda(limita(valor + s * Math.max(passo * 4, 10 ** -casas), de, ate)); };
  return <span className="numero" role="slider" tabIndex={0} aria-label={rotulo} aria-valuemin={de} aria-valuemax={ate} aria-valuenow={+valor.toFixed(casas)} onPointerDown={pega} onKeyDown={tecla} {...resto}>{valor.toFixed(casas).replace(/^-0$/, "0")}</span>;
}

// o mesmo número no celular: um trilho largo, pro dedo. De lado muda o valor, pra cima e pra baixo a página rola
function Corre({ nome, valor, de, ate, passo, casas = 0, muda, rotulo, ...resto }) {
  const via = useRef(null), pega = (e) => {
    if (e.pointerType === "mouse" && e.button) return; const a = e.currentTarget, x0 = e.clientX, r = via.current.getBoundingClientRect(), em = (x) => limita(de + ((x - r.left) / r.width) * (ate - de), de, ate); let anda = false; a.setPointerCapture(e.pointerId);
    const move = (m) => { if (!anda && Math.abs(m.clientX - x0) < 5) return; anda = true; a.classList.add("na-mao"); muda(em(m.clientX)); }, solta = (m) => { if (m.type === "pointerup" && !anda) muda(em(m.clientX)); a.classList.remove("na-mao"); for (const [n, f] of ouve) a.removeEventListener(n, f); }, ouve = [["pointermove", move], ["pointerup", solta], ["pointercancel", solta]]; for (const [n, f] of ouve) a.addEventListener(n, f);
  };
  const tecla = (e) => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!s) return; e.preventDefault(); muda(limita(valor + s * passo, de, ate)); };
  return <div className="corre" role="slider" tabIndex={0} aria-label={rotulo} aria-valuemin={de} aria-valuemax={ate} aria-valuenow={+valor.toFixed(casas)} onPointerDown={pega} onKeyDown={tecla} {...resto}><b>{nome}</b><span className="via" ref={via}><i style={{ "--k": (valor - de) / (ate - de) }} /></span><em>{valor.toFixed(casas).replace(/^-0$/, "0")}</em></div>;
}

export default function Codigo() {
  const estreito = useEstreito(), fino = FINO[+estreito];
  const [trama, mexe] = useState({ feito: 2, tam: fino, giro: 0, ritmo: 1, mexeu: jaMostrou }), raiz = useRef(null), tela = useRef(null), viva = useRef(trama), { feito, tam, giro, ritmo } = trama; viva.current = trama; if (trama.mexeu) jaMostrou = true;
  const muda = useCallback((n) => (v) => { mao.fala = ""; mexe((t) => ({ ...t, [n]: v, mexeu: true })); }, []);
  // na primeira vez que o cursor João chega aqui, ele mesmo puxa o número e devolve, pra mostrar que mexe
  useEffect(() => {
    const el = raiz.current.closest("[data-obra]"); let para = null; const chega = () => { if (viva.current.mexeu || para) return; if (calmo) return; let t0 = null; mao.fala = "arrasta o número";
      para = anda((t) => { t0 ??= t; const s = t - t0, k = suave((s - 0.5) / 1.3) * (1 - suave((s - 2.2) / 1.3)); if (viva.current.mexeu) { mao.puxa = 0; para(); return; } mao.puxa = 100 * k; if (s > 0.5 && s < 3.5) mexe((x) => (x.mexeu ? x : { ...x, tam: mistura(fino, GROSSO, k) })); if (s > 3.6) { mao.puxa = 0; mexe((x) => ({ ...x, tam: x.mexeu ? x.tam : fino, mexeu: true })); para(); } }); };
    el.addEventListener("mao", chega); return () => { el.removeEventListener("mao", chega); para?.(); mao.puxa = 0; };
  }, []);
  // o cursor desenhado: ocupa o painel todo, e só trabalha quando está à vista
  useEffect(() => {
    let foi = true, k = null, sai = null, vista = false, T = 0, W = 0, H = 0; const c = tela.current, painel = c.parentElement;
    const encaixa = () => { if (!k || !painel.offsetWidth) return; W = painel.offsetWidth; H = painel.offsetHeight; const deitado = W > H * 0.9 && !raiz.current.dataset.dedo, a = raiz.current.dataset.dedo ? Math.min(H * 0.9, W * 1.1) : deitado ? H * 1.24 : Math.min(H * 0.74, W * 1.3), l = (a * 620) / 880; k.tamanho(W, H, [(W - l) / 2 - (deitado ? 0 : W * 0.02), deitado ? H * 0.1 : (H - a) / 2, l, a]); };
    const ro = new ResizeObserver(encaixa); ro.observe(painel); const io = new IntersectionObserver(([e]) => { vista = e.isIntersecting; if (vista && !k && !sai) nasce(); }, { rootMargin: "300px" }); io.observe(c);
    const nasce = () => { sai = () => {}; fazTrama(c, { fonte: molde(["#fff", "#c4c4c4", "#7a7a7a"]), escura: molde(["#c9c9c9", "#5e5e5e", "#2e2e2e"]), nasce: 2 }).then((r) => { if (!foi || !r) return r?.fecha(); k = r; k.estado.tinta = 1; encaixa(); sai = anda((t, dt) => { if (!vista || !W) return; const { feito: f, tam: p, giro: g, ritmo: v } = viva.current, e = k.estado, reto = (g * Math.PI) / 180; T += dt * v; k.modo(f, [W / 2, H]); if (e.passo !== p || e.reto !== reto) { e.passo = p; e.reto = reto; e.giro = 0.38 + reto; e.sujo = true; } if (e.vira < 1) e.vira = Math.min(1, e.vira + dt / 0.95); if (k.anda()) { const q = e.vira; e.vira = suave(q); k.quadro(calmo ? 0 : T); e.vira = q; } }); }, () => {}); };
    return () => { foi = false; sai?.(); io.disconnect(); ro.disconnect(); k?.fecha(); };
  }, []);
  const troca = () => { mao.fala = ""; mexe((t) => ({ ...t, feito: ORDEM[(ORDEM.indexOf(t.feito) + 1) % 5], mexeu: true })); };
  const desenho = <span className="painel"><canvas ref={tela} role="img" aria-label="O cursor do João desenhado pelo código" /></span>;
  return (
    <div className="codigo" ref={raiz} data-dedo={estreito || undefined}>
      {estreito && <div className="mesa">
        <div className="feito" role="radiogroup" aria-label="Feito de">{ORDEM.map((n) => <button key={n} type="button" role="radio" aria-checked={n === feito} onClick={() => muda("feito")(n)}>{FEITO[n]}</button>)}</div>
        <Corre data-novo={trama.mexeu ? undefined : ""} nome="tamanho" valor={tam} de={5} ate={30} passo={1} muda={muda("tam")} rotulo="Tamanho da trama" />
        <Corre nome="giro" valor={giro} de={-90} ate={90} passo={5} muda={muda("giro")} rotulo="Giro da trama, em graus" />
        <Corre nome="ritmo" valor={ritmo} de={0} ate={8} passo={0.5} casas={1} muda={muda("ritmo")} rotulo="Ritmo do movimento" />
      </div>}
      {!estreito && <div className="linhas">
        <i className="nota">// mexe nos números</i>
        <span><i>const</i> cursor = {"{"}</span>
        <span>{"  "}feitoDe: <button type="button" className="troca" aria-label={`Feito de ${FEITO[feito]}. Trocar`} onClick={troca}>"{FEITO[feito]}"</button>,</span>
        <span>{"  "}tamanho: <Numero data-puxa data-novo={trama.mexeu ? undefined : ""} valor={tam} de={5} ate={40} passo={0.1} muda={muda("tam")} rotulo="Tamanho da trama" />,</span>
        <span>{"  "}giro: <Numero valor={giro} de={-90} ate={90} passo={0.4} muda={muda("giro")} rotulo="Giro da trama, em graus" />,</span>
        <span>{"  "}ritmo: <Numero valor={ritmo} de={0} ate={8} passo={0.03} casas={1} muda={muda("ritmo")} rotulo="Ritmo do movimento" />,</span>
        <span>{"};"}</span>
        <i className="nota">// quem digitou: a IA</i>
        <i className="nota">// quem escolheu: eu</i>
      </div>}
      {desenho}
    </div>
  );
}
