// A primeira tela, inteira só dele: quem é, o que faz e a foto. Cada coisa da frase leva pra aba dela.
// A foto sai de trás da faixa preta, e a moldura verde mostra dentro dela a trama da palavra da vez (quem move é o palco.js).
import { useEffect, useRef } from "react";
import Luz from "./Luz.jsx";
import Seta from "./Seta.jsx";
import { abas } from "../dados/abas.js";
import { calmo } from "../relogio.js";

export default function Abertura({ modo, poeModo, vai, longe }) {
  const mao = useRef(false);
  // enquanto ninguém mexe, a frase passa pelas quatro, e a moldura acompanha. O tempo só conta depois que a moldura abriu
  useEffect(() => { if (calmo || longe) return; let n = 0; const r = setInterval(() => { if (mao.current || document.hidden || !document.documentElement.classList.contains("chegou")) { n = 0; return; } if (++n === 8) { n = 0; poeModo((m) => (m + 1) % 4); } }, 500); return () => clearInterval(r); }, [longe, poeModo]);
  const P = (i, fim) => <span className="junta"><a className="palavra" href={"#" + abas[i].id} data-viva={modo === i || undefined} onPointerEnter={() => { mao.current = true; poeModo(i); }} onPointerLeave={() => { mao.current = false; }} onClick={(e) => { e.preventDefault(); vai(i); }}>{abas[i].palavra}</a>{fim}</span>;
  return (
    <section className="abertura" id="inicio">
      <Luz />
      <div className="diz">
        <p className="ola">Oi, eu sou o João Pedro.</p>
        <h1 className="frase"><span>Eu faço {P(0, ",")}</span> <span>{P(1, ",")} {P(2)}</span> <span>e {P(3, ".")}</span></h1>
        <a className="botao" href="#design" onClick={(e) => { e.preventDefault(); vai(0); }}>Ver os trabalhos<Seta baixo /></a>
      </div>
      <div className="retrato">
        <img src="./eu/retrato.webp" width="1040" height="1180" alt="João Pedro sorrindo, de camiseta preta" fetchPriority="high" />
        <span className="janela" aria-hidden="true"><span className="vidro"><canvas /></span><span className="sel"><i /><i /><i /><i /></span></span>
      </div>
    </section>
  );
}
