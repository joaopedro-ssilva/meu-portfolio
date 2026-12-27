// O cartão dos dados: o caminho de um data lake, em três paradas. O que chega torto (bruto) vira grade (limpo) e depois coluna (pronto).
// Três levas de pontos se revezam nas paradas. É desenho, não gráfico: nenhum número de verdade aqui.
import { useEffect, useRef } from "react";
import { anda, calmo, limita, mistura, suave } from "../relogio.js";

const PARADAS = [["Bruto", "chega de todo lado", "S3 e Lambda"], ["Limpo", "cada coisa no lugar", "PySpark no Glue"], ["Pronto", "responde a pergunta", "Athena e QuickSight"]];
const LEVA = 84, COLS = 12, CICLO = 4.6, VIAGEM = 1.5, ALTURAS = [[6, 9, 8, 13, 11, 17, 20], [14, 9, 12, 7, 15, 10, 17], [8, 12, 17, 13, 10, 9, 15]];
const sorte = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const pontos = ALTURAS.map((alt, l) => { const barra = alt.flatMap((h, c) => Array.from({ length: h }, (_, y) => [c, y])); return Array.from({ length: LEVA }, (_, i) => { const s = (k) => sorte(l * 1000 + i * 7 + k); return { x: s(1), y: s(2), giro: (s(3) - 0.5) * 2.4, tam: 0.55 + s(4) * 1.05, i, jeito: s(5) < 0.24 ? 1 : s(5) < 0.5 ? 2 : 0, tom: 0.34 + s(6) * 0.5, atraso: s(7), boia: s(8) * 6.28, barra: barra[i] }; }); });
const CLARO = [240, 236, 227], VERDE = [20, 198, 88], cor = (a, b, k, op) => `rgba(${a.map((v, i) => Math.round(mistura(v, b[i], k))).join()},${op.toFixed(3)})`;

export default function Dados() {
  const tela = useRef(null);
  useEffect(() => {
    const c = tela.current, x = c.getContext("2d"); let W = 0, H = 0, vista = false, T = CICLO - VIAGEM - 0.1;
    const desenha = () => {
      const d = Math.min(2, devicePixelRatio || 1); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); const col = W / 3, util = col * 0.72, s = Math.min(util / 15.4, H / 25), g = s * 1.28, cheia = Math.min(util / (12 * g), (H * 0.8) / (7 * g)), volta = Math.floor(T / CICLO), t = T - volta * CICLO;
      for (let l = 0; l < 3; l++) for (const p of pontos[l]) {
        const parada = (((l - volta) % 3) + 3) % 3, em = 2 - parada, k = suave((t - (CICLO - VIAGEM) - p.atraso * 0.55) / 0.95); // cada leva está numa parada e, no fim do ciclo, passa pra seguinte
        const lugar = (n) => n === 0 ? [col * (0.14 + p.x * 0.72), H * (0.05 + p.y * 0.9) + Math.sin(T * 1.1 + p.boia) * s * 0.35, p.giro + Math.sin(T * 0.7 + p.boia) * 0.12, p.tam, p.tom, 0] : n === 1 ? [col * 1.5 + ((p.i % COLS) - (COLS - 1) / 2) * g * cheia, H * 0.94 - (6.5 - Math.floor(p.i / COLS)) * g * cheia, 0, cheia, 0.92, 0] : [col * 2.5 + (p.barra[0] - 3) * g * 1.62, H * 0.94 - p.barra[1] * g * 0.86, 0, 1, 1, 1];
        const a = lugar(em), b = em < 2 ? lugar(em + 1) : a, m = a.map((v, i) => mistura(v, b[i], k)); let op = m[4], y = m[1] - Math.sin(k * Math.PI) * s * (em < 2 ? 1.6 : 0);
        if (em === 2) { op *= 1 - k; y += k * s * 2.4; } // a que já respondeu sai
        ponto(p, m, y, op, em === 0 ? 1 - k : 0); if (em === 2) { const n = lugar(0); ponto(p, n, n[1], n[4] * limita((t - CICLO + 0.95 - p.atraso * 0.55) / 0.35), 1); } // e volta como bruta, antes de o ciclo virar
      }
      function ponto(p, m, y, op, bruto) {
        if (op < 0.01) return; const q = s * m[3] / 2; x.save(); x.translate(m[0], y); x.rotate(m[2]); const tinta = cor(CLARO, VERDE, m[5], op);
        if (p.jeito === 1 && bruto > 0.5) { x.strokeStyle = tinta; x.lineWidth = Math.max(1, s * 0.16); x.strokeRect(-q, -q, q * 2, q * 2); } else { x.fillStyle = tinta; x.beginPath(); x.roundRect(-q, -q, q * 2, q * 2, p.jeito === 2 ? mistura(s * 0.14, q, bruto) : s * 0.14); x.fill(); } x.restore();
      }
    };
    const mede = () => { W = c.offsetWidth; H = c.offsetHeight; if (!W) return; const d = Math.min(2, devicePixelRatio || 1); c.width = W * d; c.height = H * d; desenha(); };
    const ro = new ResizeObserver(mede), io = new IntersectionObserver(([e]) => { vista = e.isIntersecting; }); ro.observe(c); io.observe(c);
    const para = calmo ? null : anda((_, dt) => { if (!vista || !W) return; T += dt; desenha(); }); return () => { para?.(); ro.disconnect(); io.disconnect(); };
  }, []);
  return (
    <div className="dados">
      <ol>{PARADAS.map(([n, d, u]) => <li key={n}><b>{n}</b><span>{d}</span><i>{u}</i></li>)}</ol>
      <canvas ref={tela} aria-hidden="true" />
    </div>
  );
}
