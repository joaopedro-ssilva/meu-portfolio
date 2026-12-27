// O João fora da tela: a frase do fun fact acende uma palavra por vez, e o desenho dela passa atrás da foto.
// A foto é sempre a mesma, inteira. Só o que está em volta muda, e nada passa na frente do rosto.
import { useEffect, useRef, useState } from "react";
import { anda, calmo, chega, limita, mistura, suave } from "../relogio.js";

const VEZ = 4.2, RAZAO = 1040 / 1180, MEIO = 0.54, LADO = 0.64, PE = 0.785, VOLTA = Math.PI * 2; // segundos de cada palavra, a forma da foto, onde está o meio do rosto, quanto sobra pra cada lado e onde o cartão corta a foto (antes do fim dela, que tem o ombro reto)
const mola = (t, forca = 1) => (t < 0 ? 0 : Math.exp(-5.5 * t) * Math.sin(t * 20) * forca), pula = (t) => { t = limita(t); return 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2; };

// Tudo aqui é medido em alturas da foto: 0 é o meio do rosto e o topo dela, 1 é a altura inteira. Cada desenho tem "tras" e, se precisar, "frente" e "eu" (quanto o João se mexe)
const corrida = {
  km: (t) => Math.round(21 * suave(t / 2.6)), angulo: (t) => -0.6 + VOLTA * 3 * suave(t / 2.9) + Math.max(0, t - 2.4) * 1.5,
  pista(x, c, de, ate) { x.lineWidth = 0.011; [0.62, 0.55, 0.48].forEach((r, i) => { x.strokeStyle = c.cor; x.globalAlpha *= i ? 0.55 : 1; x.beginPath(); x.ellipse(0, 0.59, r, r * 0.25, -0.05, de, ate); x.stroke(); x.globalAlpha /= i ? 0.55 : 1; }); },
  gente(x, c, t, frente) { const a = corrida.angulo(t); for (let i = 40; i >= 0; i--) { const b = a - i * 0.02, s = Math.sin(b); if (s > 0 !== frente) continue; const X = 0.585 * Math.cos(b), Y = 0.585 * 0.25 * s, p = (0.036 + 0.008 * s) * (1 - i / 41); x.fillStyle = c.cor; x.beginPath(); x.arc(X * Math.cos(0.05) + Y * Math.sin(0.05), 0.59 - X * Math.sin(0.05) + Y * Math.cos(0.05), p, 0, VOLTA); x.fill(); } },
  tras(x, c, t) { corrida.pista(x, c, Math.PI, VOLTA); corrida.gente(x, c, t, false); x.fillStyle = c.tinta; x.textAlign = "right"; x.font = '650 .08px "Inter Tight", sans-serif'; x.letterSpacing = "-.003px"; x.fillText("km", -0.275, 0.24); x.font = '750 .22px "Inter Tight", sans-serif'; x.letterSpacing = "-.012px"; x.fillText(corrida.km(t), -0.392, 0.24); },
  frente(x, c, t) { corrida.pista(x, c, 0, Math.PI); corrida.gente(x, c, t, true); },
  eu: (t) => -Math.abs(Math.sin(t * 8)) * 0.014 * limita(3.2 - t + 1, 0.4, 1),
};
const PESOS = [[0.455, 0.36, 0], [0.512, 0.36, 1], [0.565, 0.25, 0]];
const academia = {
  eu: (t) => (t > 1.7 ? 0.04 * (0.5 - 0.5 * Math.cos((t - 1.7) * 3.4)) : 0) + PESOS.reduce((s, _, i) => s + mola(t - 0.45 - i * 0.38, 0.012), 0),
  tras(x, c, t) {
    const y = 0.565 + academia.eu(t), cai = PESOS.reduce((s, _, i) => s + mola(t - 0.45 - i * 0.38, 0.03), 0) + (t > 1.7 ? Math.sin((t - 1.7) * 3.4) * -0.012 : 0); x.lineCap = "round"; x.strokeStyle = c.tinta; x.lineWidth = 0.024; x.beginPath(); x.moveTo(-0.62, y + cai); x.quadraticCurveTo(0, y - cai, 0.62, y + cai); x.stroke();
    PESOS.forEach(([em, alto, cor], i) => { const k = chega((t - 0.1 - i * 0.38) / 0.4); if (!k) return; for (const l of [-1, 1]) { x.globalAlpha *= k; x.fillStyle = cor ? c.cor : c.tinta; x.beginPath(); x.roundRect(l * mistura(0.9, em, k) - 0.024, y + cai - alto / 2, 0.048, alto, 0.016); x.fill(); x.globalAlpha /= k; } });
  },
};
const ARO = 0.47;
const basquete = {
  CICLO: 2.1,
  aro(x, c, de, ate) { x.strokeStyle = c.tinta; x.lineWidth = 0.018; x.beginPath(); x.ellipse(ARO, 0.33, 0.125, 0.032, 0, de, ate); x.stroke(); },
  tras(x, c, t) {
    const v = t % basquete.CICLO, u = limita((v - 0.15) / 1.05), caiu = Math.max(0, v - 1.2), rede = mola(caiu - 0.04, 0.03), R = 0.088; x.lineJoin = "round"; x.strokeStyle = c.tinta; x.lineWidth = 0.014; x.beginPath(); x.roundRect(ARO - 0.155, 0.03, 0.31, 0.25, 0.02); x.stroke(); x.strokeRect(ARO - 0.06, 0.13, 0.12, 0.1); basquete.aro(x, c, Math.PI, VOLTA);
    const X = mistura(-0.54, ARO, u), Y = u < 1 ? 0.56 * (1 - u) + 0.33 * u - 4 * 0.5 * u * (1 - u) : 0.33 + caiu * 1.05 + caiu * caiu * 0.9, some = limita((0.62 - caiu) / 0.18) * limita(v / 0.15);
    if (some > 0) { x.save(); x.globalAlpha *= some; x.translate(X, Y); x.rotate(-v * 5); x.fillStyle = c.cor; x.beginPath(); x.arc(0, 0, R, 0, VOLTA); x.fill(); x.clip(); x.strokeStyle = c.tinta; x.lineWidth = 0.009; x.beginPath(); x.moveTo(-R, 0); x.lineTo(R, 0); x.moveTo(0, -R); x.lineTo(0, R); x.stroke(); for (const l of [-1, 1]) { x.beginPath(); x.arc(l * R * 1.35, 0, R * 0.95, 0, VOLTA); x.stroke(); } x.restore(); }
    basquete.aro(x, c, 0, Math.PI); x.lineWidth = 0.008; x.beginPath(); for (let i = 0; i <= 4; i++) { const a = (i / 4) * 2 - 1, b = a * 0.62 + rede; x.moveTo(ARO + a * 0.123, 0.335 + 0.03 * Math.sqrt(1 - a * a)); x.lineTo(ARO + b * 0.12, 0.5); if (i < 4) { x.moveTo(ARO + a * 0.123, 0.335 + 0.03 * Math.sqrt(1 - a * a)); x.lineTo(ARO + (a + 0.5) * 0.62 * 0.12 + rede * 0.12, 0.5); } } x.stroke();
  },
};
// os blocos encaixam sem deixar buraco: quatro por lado, duas vezes
const PECAS = [[[[0, 0], [1, 0], [2, 0], [0, 1]], [[3, 0], [3, 1], [2, 1], [1, 1]], [[1, 2], [2, 2], [3, 2], [3, 3]], [[0, 2], [0, 3], [1, 3], [2, 3]]], [[[3, 0], [3, 1], [3, 2], [3, 3]], [[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 1], [1, 1], [0, 2], [1, 2]], [[2, 2], [2, 3], [1, 3], [0, 3]]]];
const jogar = {
  tras(x, c, t) {
    const L = 0.079, ciclo = 4.2, v = t % ciclo, cores = [c.tinta, c.cor, c.meio, c.claro], sai = limita((v - 3.75) / 0.35);
    for (let n = 0; n < 16; n++) { const lado = n % 2, i = n >> 1, em = v - n * 0.17; if (em < 0) continue; const peca = PECAS[lado ^ (i > 3)][i % 4], sobe = i > 3 ? 4 : 0, falta = Math.max(0, 8 - Math.floor(em / 0.055));
      for (const [a, b] of peca) { const X = (lado ? LADO - 4 * L : -LADO) + a * L, Y = PE - 0.01 - (b + sobe + 1 + falta) * L; if (sai && (b + sobe) / 8 < sai * 1.2) continue; x.fillStyle = cores[(i + lado * 2 + (i > 3 ? 1 : 0)) % 4]; x.fillRect(X + 0.004, Y + 0.004, L - 0.008, L - 0.008); } }
  },
};
const CURVA = [[-0.6, 0.6], [-0.68, 0.02], [-0.18, 0.02], [-0.29, 0.3], [-0.4, 0.56], [-0.54, 0.2], [0, -0.07], [0.5, -0.32], [0.16, 0.48], [0.42, 0.44], [0.6, 0.41], [0.64, 0.22], [0.54, 0.12]], PASSA = [0, 0.68, 0.85, 1.03, 1.6];
const riscoTodo = Array.from({ length: 4 }, (_, s) => CURVA.slice(s * 3, s * 3 + 4)).flatMap((p) => Array.from({ length: 40 }, (_, i) => { const u = i / 40, w = 1 - u; return [0, 1].map((e) => w ** 3 * p[0][e] + 3 * w * w * u * p[1][e] + 3 * w * u * u * p[2][e] + u ** 3 * p[3][e]); }));
const criar = {
  tras(x, c, t) {
    const n = Math.floor(riscoTodo.length * suave(t / 1.7)); x.lineCap = x.lineJoin = "round"; x.strokeStyle = c.cor; x.lineWidth = 0.03; x.beginPath(); for (let i = 0; i < n; i++) x.lineTo(...riscoTodo[i]); x.stroke();
    x.strokeStyle = c.tinta; x.lineWidth = 0.007; for (let s = 0; s <= 4; s++) { const k = pula((t - PASSA[s]) / 0.35); if (t < PASSA[s]) continue; const p = CURVA[s * 3]; for (const q of [CURVA[s * 3 - 1], CURVA[s * 3 + 1]]) if (q && s && s < 4) { const X = mistura(p[0], q[0], k * 0.45), Y = mistura(p[1], q[1], k * 0.45); x.beginPath(); x.moveTo(...p); x.lineTo(X, Y); x.stroke(); x.fillStyle = c.tinta; x.beginPath(); x.arc(X, Y, 0.012, 0, VOLTA); x.fill(); } x.fillStyle = c.claro; const l = 0.034 * k; x.fillRect(p[0] - l / 2, p[1] - l / 2, l, l); x.strokeRect(p[0] - l / 2, p[1] - l / 2, l, l); }
    const forma = (em, X, Y, giro, f) => { const k = t < em ? 0 : pula((t - em) / 0.45); if (k <= 0) return; x.save(); x.translate(X, Y + Math.sin(t * 1.8 + em) * 0.008); x.rotate(giro + (t - em) * 0.12); x.scale(k, k); x.beginPath(); f(); x.restore(); };
    forma(1.2, -0.52, 0.69, 0, () => { x.fillStyle = c.tinta; x.arc(0, 0, 0.07, 0, VOLTA); x.fill(); }); forma(1.45, 0.43, -0.05, 0.3, () => { x.fillStyle = c.tinta; x.roundRect(-0.06, -0.06, 0.12, 0.12, 0.014); x.fill(); });
    forma(1.7, 0.55, 0.66, 0, () => { x.strokeStyle = c.tinta; x.lineWidth = 0.028; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4; x.moveTo(-0.07 * Math.cos(a), -0.07 * Math.sin(a)); x.lineTo(0.07 * Math.cos(a), 0.07 * Math.sin(a)); } x.stroke(); });
  },
};
const DESENHOS = [corrida, academia, basquete, jogar, criar];

export default function Fora({ fun }) {
  const [vez, poe] = useState(0), tela = useRef(null), viva = useRef({ vez: 0, t: 0, mao: false }), troca = (n) => { if (viva.current.vez !== n) { viva.current.sai = viva.current.vez; viva.current.saiu = viva.current.t; viva.current.vez = n; viva.current.t = 0; } poe(n); };
  useEffect(() => {
    const c = tela.current, x = c.getContext("2d"), v = viva.current, foto = new Image(); let W = 0, H = 0, P = 0, D = 1, eu = null, vista = false, cores;
    const desenho = (n, t, k) => { x.save(); x.globalAlpha = k; return [DESENHOS[n], t]; };
    v.desenha = () => {
      if (!W) return; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); x.translate(W / 2, H - P * PE); x.scale(P, P); const entra = calmo ? 1 : limita(v.t / 0.25), some = v.sai == null || calmo ? 0 : 1 - limita(v.t / 0.25), t = calmo ? 3 : v.t, camada = (qual) => { if (some) { const [d, s] = desenho(v.sai, v.saiu + v.t, some); d[qual]?.(x, cores, s); x.restore(); } const [d, s] = desenho(v.vez, t, entra); d[qual]?.(x, cores, s); x.restore(); };
      camada("tras"); const mexe = (DESENHOS[v.vez].eu?.(t) ?? 0) * entra + (some ? (DESENHOS[v.sai].eu?.(v.saiu + v.t) ?? 0) * some : 0); if (eu) x.drawImage(eu, -RAZAO * MEIO, mexe, RAZAO, 1); camada("frente");
    };
    const mede = () => {
      W = c.offsetWidth; H = c.offsetHeight; if (!W) return; D = Math.min(2, devicePixelRatio || 1); c.width = W * D; c.height = H * D; P = Math.min(H / 0.96, W / (LADO * 2 + 0.05)); const e = getComputedStyle(c), cor = (n) => e.getPropertyValue(n).trim(); cores = { tinta: cor("--texto"), cor: cor("--mao"), meio: cor("--suave"), claro: cor("--claro") };
      if (foto.naturalWidth) { eu = Object.assign(document.createElement("canvas"), { width: Math.round(P * RAZAO * D), height: Math.round(P * D) }); const y = eu.getContext("2d"); y.imageSmoothingQuality = "high"; y.drawImage(foto, 0, 0, eu.width, eu.height); } v.desenha(); // a foto já no tamanho certo: reduzir a cada quadro custa caro
    };
    const ro = new ResizeObserver(mede), io = new IntersectionObserver(([e]) => { vista = e.isIntersecting; if (vista && !foto.src) { foto.onload = mede; foto.src = "./eu/retrato.webp"; } }, { rootMargin: "300px" }); ro.observe(c); io.observe(c); document.fonts?.ready.then(mede);
    const para = calmo ? null : anda((_, dt) => { if (!vista || !W) return; v.t += dt; if (v.t > VEZ && !v.mao) troca((v.vez + 1) % DESENHOS.length); v.desenha(); });
    return () => { para?.(); ro.disconnect(); io.disconnect(); foto.onload = null; };
  }, []);
  useEffect(() => { if (calmo) viva.current.desenha?.(); }, [vez]);
  let n = 0; const partes = fun.frases.map((f) => f.split(/\[(.+?)\]/).map((s, i) => (i % 2 ? [s, n++] : s)));
  return (
    <aside className="fora" data-obra aria-label={fun.nome}>
      <div className="fora-diz">
        <p className="fora-nome">{fun.nome}</p>
        {partes.map((f, i) => <p key={i}>{f.map((s) => (Array.isArray(s) ? <button key={s[1]} type="button" data-viva={s[1] === vez || undefined} aria-pressed={s[1] === vez} onClick={() => troca(s[1])} onPointerEnter={(e) => { if (e.pointerType === "mouse") { viva.current.mao = true; troca(s[1]); } }} onPointerLeave={() => { viva.current.mao = false; }}>{s[0]}</button> : s))}{i === partes.length - 1 && <i data-mira="" />}</p>)}
      </div>
      <canvas ref={tela} role="img" aria-label="João Pedro sorrindo, de camiseta preta, com um desenho em volta pra cada coisa que gosta" />
    </aside>
  );
}
