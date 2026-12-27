// A festa de exemplo do Marketing. Ela não existe: chama GIRA, e tudo aqui é desenhado em código, sem imagem nem vídeo.
// São telinhas de rede social (post, story, reels, conversa, perfil) com a arte da festa dentro. O jeito de cada uma se mexer mora no festa.css.
import { useEffect, useId, useRef } from "react";
import { anda, calmo, dedo } from "../relogio.js";
import { letras } from "../dados/letras.js";
import "../festa.css";

// ---- o globo de espelhos: um só é desenhado, e todas as telas à vista copiam dele
const globos = new Set(), FILAS = 13, LUZES = [[[-0.48, 0.62, 0.62], 10, [255, 246, 228]], [[0.72, 0.28, 0.63], 8, [255, 150, 70]], [[-0.72, -0.36, 0.6], 6, [255, 92, 156]], [[0.2, -0.78, 0.6], 9, [255, 214, 170]], [[0.55, 0.8, 0.2], 7, [255, 176, 200]], [[0.1, 0.1, 0.99], 3, [150, 44, 96]]];
const sorte = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const espelhos = Array.from({ length: FILAS }, (_, r) => { const a = Math.PI * (r / FILAS - 0.5), b = Math.PI * ((r + 1) / FILAS - 0.5), n = Math.max(5, Math.round(27 * Math.cos((a + b) / 2))); return Array.from({ length: n }, (_, c) => ({ a, b, c: (c / n) * 6.2832, d: ((c + 1) / n) * 6.2832, dx: (sorte(r * 50 + c) - 0.5) * 0.3, dy: (sorte(r * 50 + c + 900) - 0.5) * 0.3 })); }).flat();
let mestre = null, T = 1, vez = 0, para = null;
function desenha(lado) {
  mestre ??= document.createElement("canvas"); if (mestre.width !== lado) mestre.width = mestre.height = lado; const x = mestre.getContext("2d"), R = lado / 2 - 1, ct = Math.cos(0.3), st = Math.sin(0.3); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, lado, lado); x.translate(lado / 2, lado / 2);
  x.fillStyle = "#1c0410"; x.beginPath(); x.arc(0, 0, R, 0, 6.2832); x.fill();
  const em = (f, l) => { const X = Math.cos(f) * Math.sin(l), Y = Math.sin(f), Z = Math.cos(f) * Math.cos(l); return [X, Y * ct - Z * st, Y * st + Z * ct]; };
  for (const e of espelhos) {
    const g = T * 0.5, l = (e.c + e.d) / 2 + g, f = (e.a + e.b) / 2, n = em(f, l); if (n[2] < 0.03) continue;
    const nx = n[0] + e.dx, ny = n[1] + e.dy, nz = n[2], k = 1 / Math.hypot(nx, ny, nz), v = [2 * nz * nx * k * k, 2 * nz * ny * k * k, 2 * nz * nz * k * k - 1], cor = [74, 20, 50];
    for (const [d, forca, c] of LUZES) { const q = Math.max(0, v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) ** forca * 1.25; for (let i = 0; i < 3; i++) cor[i] += c[i] * q; }
    const fa = f + (e.a - f) * 0.86, fb = f + (e.b - f) * 0.86, lc = l + (e.c - e.d) * 0.43, ld = l + (e.d - e.c) * 0.43; x.fillStyle = `rgb(${cor.map((c) => Math.min(255, c) | 0).join()})`; x.beginPath();
    for (const [i, p] of [em(fa, lc), em(fa, ld), em(fb, ld), em(fb, lc)].entries()) x[i ? "lineTo" : "moveTo"](p[0] * R, -p[1] * R); x.fill();
  }
}
function copia(forca) {
  const vivos = [...globos].filter((g) => forca || g.tela.classList.contains("ve")); if (!vivos.length) return; const d = Math.min(2, devicePixelRatio || 1), ls = vivos.map((g) => Math.min(460, Math.round(g.c.offsetWidth * d))); desenha(Math.max(40, ...ls));
  vivos.forEach((g, i) => { if (!ls[i]) return; if (g.c.width !== ls[i]) g.c.width = g.c.height = ls[i]; const x = g.c.getContext("2d"); x.clearRect(0, 0, ls[i], ls[i]); x.drawImage(mestre, 0, 0, ls[i], ls[i]); });
}
function Globo() {
  const c = useRef(null);
  useEffect(() => { const g = { c: c.current, tela: c.current.closest(".tela") }; globos.add(g); copia(true); if (!calmo) para ??= anda((_, dt) => { T += dt; if (dedo && (vez = !vez)) return; copia(); }); return () => { globos.delete(g); if (!globos.size) { para?.(); para = null; } }; }, []);
  return <span className="globo"><canvas ref={c} />{[[30, 26, 0], [68, 40, 1], [44, 66, 2]].map(([x, y, i]) => <svg key={i} viewBox="-10 -10 20 20" style={{ left: x + "%", top: y + "%", "--i": i }}><path d="M0-10Q1-1 10 0 1 1 0 10-1 1-10 0-1-1 0-10Z" /></svg>)}</span>;
}

// ---- peças que se repetem
const Nome = ({ p, className = "" }) => { const { caixa: [x, y, w, h], letras: l } = letras[p]; return <svg className={"nome-f " + className} viewBox={`${x} ${y} ${w} ${h}`}><g className="fundo-f" transform="translate(34 46)">{l.map((d, i) => <path key={i} d={d} style={{ "--l": i }} />)}</g><g>{l.map((d, i) => <path key={i} d={d} style={{ "--l": i }} />)}</g></svg>; };
const Arte = ({ jeito = "", p = "gira", data = "sáb, 22h" }) => <div className={"arte " + jeito}><i className="raios" /><span className="fio" /><Globo /><Nome p={p} />{data && <span className="data">{data}</span>}</div>;
const TRACOS = { coracao: "M12 20.5C5 15.6 2.5 12.4 2.5 8.9 2.5 6 4.7 4 7.2 4c2 0 3.7 1 4.8 2.9C13.1 5 14.8 4 16.8 4c2.5 0 4.7 2 4.7 4.9 0 3.5-2.5 6.7-9.5 11.6Z", balao: "M12 3.5c-5 0-9 3.4-9 7.8 0 2.4 1.2 4.5 3.1 6L5.4 21l4-2c.8.2 1.7.3 2.6.3 5 0 9-3.5 9-7.9S17 3.5 12 3.5Z", aviao: "M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5Z", guarda: "M6 3.5h12v17L12 16l-6 4.5Z" };
const Icone = ({ i }) => <svg className={"ic ic-" + i} viewBox="0 0 24 24"><path d={TRACOS[i]} /></svg>;
const Rosto = () => { const [x, y, , h] = letras.gira.caixa; return <span className="rosto"><svg viewBox={`${x - 330} ${y - 420} ${h + 840} ${h + 840}`}><path d={letras.gira.letras[0]} /></svg></span>; };
const Topo = ({ sub }) => <div className="topo-f"><Rosto /><b>festagira{sub && <small>{sub}</small>}</b><i className="pontos-f" /></div>;
const Tempo = () => <span className="tempo-f"><i /><i /><i /></span>;
const Responde = () => <div className="responde"><span>Mensagem</span><Icone i="coracao" /><Icone i="aviao" /></div>;

function Copo() {
  const id = useId();
  return <svg className="copo" viewBox="0 0 120 170"><defs><clipPath id={id}><path d="M17 45H103L92 156Q91 164 83 164H37Q29 164 28 156Z" /></clipPath></defs>
    <path className="canudo" d="M66 120 84 8" /><g clipPath={`url(#${id})`}><rect x="10" y="40" width="100" height="130" className="vidro-f" /><g className="bebida"><path d="M-60 62Q-45 54-30 62T0 62 30 62 60 62 90 62 120 62 150 62 180 62V200H-60Z" /></g><g className="gelo"><rect x="34" y="66" width="26" height="26" rx="6" transform="rotate(-14 47 79)" /><rect x="62" y="74" width="24" height="24" rx="6" transform="rotate(18 74 86)" /><rect x="44" y="100" width="22" height="22" rx="6" transform="rotate(8 55 111)" /></g></g>
    <path className="borda-f" d="M17 45H103L92 156Q91 164 83 164H37Q29 164 28 156Z" /><g className="limao"><circle cx="24" cy="42" r="19" /><circle cx="24" cy="42" r="14.5" />{[0, 60, 120].map((a) => <path key={a} d="M24 28V56" transform={`rotate(${a} 24 42)`} />)}</g></svg>;
}
// a pista: três filas de gente no escuro, de braço pra cima
const gente = [0, 1, 2].map((f) => Array.from({ length: 7 - f }, (_, i) => { const x = (i + 0.5) * (112 / (7 - f)) - 6 + (sorte(f * 9 + i) - 0.5) * 7, y = 52 + f * 17 + sorte(f * 9 + i + 40) * 7, r = 4.6 + f * 1.5, b = sorte(f * 9 + i + 70); return { x, y, r, b, k: f * 7 + i }; }));
const Pista = () => <svg className="pista" viewBox="0 0 100 178" preserveAspectRatio="xMidYMid slice"><g className="feixes">{[-34, -12, 12, 34].map((a, i) => <path key={a} d="M50-6 34 150H66Z" transform={`rotate(${a} 50 -6)`} style={{ "--i": i }} />)}</g>
  {gente.map((fila, f) => <g key={f} className={"fila f" + f}>{fila.map((p) => <g key={p.k} className="alguem" style={{ "--i": p.k % 5 }}><circle cx={p.x} cy={p.y + 40} r={p.r} /><path d={`M${p.x - p.r * 2} 190V${p.y + 40 + p.r * 2.6}Q${p.x - p.r * 1.8} ${p.y + 40 + p.r * 1.25} ${p.x} ${p.y + 40 + p.r * 1.25}T${p.x + p.r * 2} ${p.y + 40 + p.r * 2.6}V190Z`} />{p.b > 0.35 && <path className="braco" strokeWidth={p.r * 0.72} d={`M${p.x + p.r * 1.5} ${p.y + 42 + p.r * 1.8}L${p.x + p.r * 2} ${p.y + 40 - p.r * 0.4} ${p.x + p.r * (1.2 + p.b)} ${p.y + 40 - p.r * 2.8}`} />}{p.b < 0.7 && <path className="braco" strokeWidth={p.r * 0.72} d={`M${p.x - p.r * 1.5} ${p.y + 42 + p.r * 1.8}L${p.x - p.r * 2} ${p.y + 40 - p.r * 0.2} ${p.x - p.r * (1 + p.b)} ${p.y + 40 - p.r * 2.6}`} />}</g>)}</g>)}</svg>;

// ---- as telas
const CENAS = {
  // na lista das quatro habilidades
  post: () => <div className="claro-f post-f"><Topo /><div className="foto-f"><Arte jeito="feed" /><span className="alca"><i /><i /><i /><i /></span></div><div className="acoes"><Icone i="coracao" /><Icone i="balao" /><Icone i="aviao" /><Icone i="guarda" /></div><p className="riscos"><i /><i /></p></div>,
  story: () => <div className="story-f danca"><Arte /><Tempo /><Topo /><Responde /></div>,
  reels: () => <div className="reels-f"><div className="corte" style={{ "--i": 0 }}><Pista /></div><div className="corte" style={{ "--i": 1 }}><Arte jeito="perto" data="" /></div><div className="corte brinde" style={{ "--i": 2 }}><Copo /><Copo /></div><div className="corte" style={{ "--i": 3 }}><Arte jeito="letrao" data="" /></div>
    <div className="lado"><Icone i="coracao" /><Icone i="balao" /><Icone i="aviao" /></div><div className="mesa-f"><span className="clipes">{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--i": i }} />)}</span><span className="onda">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ "--h": (i % 7 === 0 ? 1 : 0.22 + sorte(i + 5) * 0.5).toFixed(2) }} />)}</span><b className="agulha" /></div></div>,
  papo: () => <div className="claro-f papo"><Topo /><div className="falas"><p className="deles" style={{ "--i": 0 }}>tem ingresso?</p><p className="nossa digita"><i /><i /><i /></p><p className="nossa" style={{ "--i": 1 }}>Tem! É só tocar</p><div className="nossa bilhete" style={{ "--i": 2 }}><Arte jeito="mini" data="" /><span>Garantir</span></div><p className="deles" style={{ "--i": 3 }}>boa! <Icone i="coracao" /></p></div><div className="responde"><span>Mensagem</span><Icone i="aviao" /></div></div>,
  // no caminho da festa
  avisa: () => <div className="claro-f perfil"><div className="capa-f"><Rosto /><p className="riscos"><i /><i /></p><span className="segue-f">Seguir</span></div><div className="grade"><Arte jeito="mural" /><span className="tampas">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--i": 11 - i }} />)}</span></div></div>,
  anuncia: () => <div className="story-f danca anuncio"><Arte /><Topo sub="patrocinado" /><span className="compra">Comprar ingresso<i className="toque" /></span></div>,
  motivo: () => <div className="story-f motivo"><i className="raios" /><Tempo /><Nome p="open" /><Copo /><span className="etiqueta">até 00h</span></div>,
  aperta: () => <div className="story-f aperta"><Tempo /><Nome p="ultimo" /><Nome p="lote" /><span className="bilhetes">{Array.from({ length: 12 }, (_, i) => <svg key={i} viewBox="0 0 60 36" style={{ "--i": [0, 5, 2, 9, 3, 8, 11, 1, 6, 4, 10, 7][i] }}><path d="M4 0H56A4 4 0 0 1 60 4V12A6 6 0 0 0 60 24V32A4 4 0 0 1 56 36H4A4 4 0 0 1 0 32V24A6 6 0 0 0 0 12V4A4 4 0 0 1 4 0Z" /><path className="picote" d="M42 5V31" /></svg>)}</span></div>,
  chama: () => <div className="story-f danca chama"><Arte jeito="noite" p="hoje" data="" /><Tempo /><Topo /><span className="amores">{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" style={{ "--i": i }}><path d={TRACOS.coracao} /></svg>)}</span><Responde /></div>,
};
export const ETAPAS = ["avisa", "anuncia", "motivo", "aperta", "chama"];
export const Cena = ({ qual }) => CENAS[qual]();

// o celular. Fora da vista, tudo dentro dele para
export function Tela({ children }) {
  const el = useRef(null);
  useEffect(() => { const t = el.current, io = new IntersectionObserver(([e]) => t.classList.toggle("ve", e.isIntersecting)); io.observe(t); return () => io.disconnect(); }, []);
  return <div className="tela" ref={el} aria-hidden="true"><div className="vista">{children}</div></div>;
}
export default function Etapa({ qual }) { return <Tela><Cena qual={qual} /></Tela>; }
