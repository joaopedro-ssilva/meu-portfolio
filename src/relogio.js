// Um relógio só pra página inteira. Quem anda se inscreve e recebe (tempo, passo) em segundos.
const quem = new Set(); let preso = 0, antes = 0;
const bate = (ms) => { const t = ms / 1000, p = Math.min(0.05, t - antes || 0.016); antes = t; for (const f of quem) f(t, p); preso = quem.size ? requestAnimationFrame(bate) : 0; };
export const anda = (f) => { quem.add(f); if (!preso) { antes = performance.now() / 1000; preso = requestAnimationFrame(bate); } return () => quem.delete(f); };
export const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, dedo = matchMedia("(hover: none)").matches;
export const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mistura = (a, b, t) => a + (b - a) * t;
export const suave = (t) => { t = limita(t); return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2; }, chega = (t) => 1 - (1 - limita(t)) ** 4;
// segue um alvo sem depender da taxa de quadros
export const segue = (v, alvo, forca, p) => v + (alvo - v) * (1 - Math.exp(-forca * p));
export const espera = (ms) => new Promise((r) => setTimeout(r, ms));
