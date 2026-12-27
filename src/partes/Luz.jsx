// A luz da abertura: sol de janela batendo na parede, com sombra de folha balançando, e a sombra do João atrás dele.
// Fica tudo atrás da foto. A luz é macia, então é desenhada pequena (um terço do tamanho) e esticada: custa pouco até no celular.
import { useEffect, useRef } from "react";
import { anda, calmo, segue } from "../relogio.js";

const PONTA = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;
// tudo medido em larguras da foto, a partir do canto dela
const COR = `#version 300 es
precision highp float; out vec4 cor; uniform vec2 uTela, uLado; uniform vec4 uFoto; uniform float uT;
float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float mancha(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(sorte(i), sorte(i + vec2(1, 0)), f.x), mix(sorte(i + vec2(0, 1)), sorte(i + 1.), f.x), f.y); }
// uma folha de palmeira: o cabo é uma curva, e de cada lado saem as tiras, que balançam cada uma no seu tempo
float folha(vec2 q, vec2 a, vec2 b, vec2 c, float longa, float macia) {
  float s = 0.; for (int i = 0; i < 15; i++) { float t = (float(i) + 1.) / 16.; vec2 p = mix(mix(a, b, t), mix(b, c, t), t), r = normalize(mix(b - a, c - b, t)); float l = longa * sin(3.1416 * min(1., .16 + t * .8));
    for (float k = -1.; k < 2.; k += 2.) { float g = k * (mix(1.2, .42, t) + .05 * sin(uT * 1.5 + t * 7. + k)); vec2 d = vec2(r.x * cos(g) - r.y * sin(g), r.x * sin(g) + r.y * cos(g)), e = q - p; float h = clamp(dot(e, d) / l, 0., 1.), largo = .017 * (1. - h) * (.35 + 2.2 * h); s = max(s, smoothstep(macia, -macia * .35, length(e - d * l * h) - largo)); }
    s = max(s, smoothstep(macia, 0., length(q - p) - .004)); }
  return s;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uTela.y - gl_FragCoord.y), q = (px - uFoto.xy) / uFoto.z, d = q - vec2(.36, .22) - uLado * .035; d.x += d.y * .26; d.y += d.x * .06; d.x *= 1. - d.y * .16;
  vec2 meio = vec2(.7, .56), vao = meio * 2. / vec2(3., 2.); float macia = mix(.012, .05, smoothstep(-.5, .5, d.y));
  vec2 borda = smoothstep(vec2(0.), vec2(macia * 1.6), meio - abs(d)), ripa = abs(fract((d + meio) / vao + .5) - .5) * vao; ripa = smoothstep(vec2(.014), vec2(.014 + macia), ripa);
  float vento = sin(uT * .55) * .6 + sin(uT * 1.27 + 1.) * .28 + sin(uT * 2.3) * .08; vec2 z = q - uLado * .06;
  float f = folha(z, vec2(.86, -.52), vec2(.34, -.42 + vento * .02), vec2(-.08 + vento * .025, .2 + vento * .05), .36, .02); f = max(f, .8 * folha(z, vec2(1.42, .62), vec2(1.2, .22), vec2(.86 - vento * .035, -.12 + vento * .02), .3, .035));
  float nuvem = .86 + .14 * sin(uT * .31 + 1.2), luz = borda.x * borda.y * ripa.x * ripa.y * (1. - .9 * f) * nuvem, parede = .032 * mancha(px / uFoto.z * 5.) + .016 * mancha(px / uFoto.z * 17.);
  float a = luz * .95; cor = vec4(vec3(1., .984, .94) * a + vec3(.16, .12, .07) * parede * (1. - a), a + parede * (1. - a));
}`;

function acende(c) {
  const g = c.getContext("webgl2", { antialias: false, powerPreference: "low-power" }); if (!g) return null;
  const peca = (tipo, s) => { const x = g.createShader(tipo); g.shaderSource(x, s); g.compileShader(x); return x; }, p = g.createProgram(); g.attachShader(p, peca(g.VERTEX_SHADER, PONTA)); g.attachShader(p, peca(g.FRAGMENT_SHADER, COR)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return null;
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const l = g.getAttribLocation(p, "p"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
  const u = Object.fromEntries(["uTela", "uFoto", "uT", "uLado"].map((n) => [n, g.getUniformLocation(p, n)])); return { g, u, apaga: () => g.getExtension("WEBGL_lose_context")?.loseContext() };
}

export default function Luz() {
  const tela = useRef(null), sombra = useRef(null);
  useEffect(() => {
    const c = tela.current, parede = c.parentElement, foto = parede.parentElement.querySelector(".retrato"); let luz = null, vista = true, T = 3, vez = 0, F = [0, 0, 1, 1], alvo = [0, 0], lado = [0, 0];
    const pinta = () => { if (!luz) return; const { g, u } = luz; g.viewport(0, 0, c.width, c.height); g.uniform2f(u.uTela, c.width, c.height); g.uniform4f(u.uFoto, ...F); g.uniform1f(u.uT, T); g.uniform2f(u.uLado, ...lado); g.drawArrays(g.TRIANGLES, 0, 3); };
    const mede = () => { const W = parede.offsetWidth, H = parede.offsetHeight, k = Math.min(1 / 3, 640 / W); c.width = Math.round(W * k); c.height = Math.round(H * k); F = [foto.offsetLeft * k, foto.offsetTop * k, foto.offsetWidth * k, foto.offsetHeight * k]; pinta(); };
    // o mouse move o sol um pouco, e a sombra vai pro outro lado
    const mexe = (e) => { if (e.pointerType === "mouse") alvo = [(e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1]; };
    const ro = new ResizeObserver(mede), io = new IntersectionObserver(([e]) => { vista = e.isIntersecting; }); io.observe(parede); if (!calmo) addEventListener("pointermove", mexe);
    const nasce = setTimeout(() => { luz = acende(c); ro.observe(parede); ro.observe(foto); if (luz) c.classList.add("on"); }, 250); // depois da primeira pintura, pra não atrasar a frase
    const para = calmo ? null : anda((_, dt) => { if (!vista) return; T += dt; lado = lado.map((v, i) => segue(v, alvo[i], 2.2, dt)); const s = Math.sin(T * 0.4) * 0.35; sombra.current.style.transform = `translate3d(${(-(lado[0] + s) * 9).toFixed(2)}px, ${(-lado[1] * 5).toFixed(2)}px, 0)`; if ((vez = !vez)) pinta(); });
    return () => { clearTimeout(nasce); para?.(); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", mexe); luz?.apaga(); };
  }, []);
  return <div className="luz" aria-hidden="true"><canvas ref={tela} /><span className="sombra" ref={sombra}><img src="./eu/sombra.webp" alt="" /></span></div>;
}
