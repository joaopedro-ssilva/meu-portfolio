// Sobre mim: quem ele é numa frase, o cartão com a foto e o fun fact, e o resto em linhas curtas.
// O texto mora em dados/eu.js.
import Ficha from "./Ficha.jsx";
import Fora from "./Fora.jsx";
import { Linhas } from "./Miolo.jsx";
import { sobre } from "../dados/eu.js";

export default function Sobre({ contato }) {
  return (
    <section className="parte p-sobre" data-i={4} data-cor="sobre" id="sobre" aria-labelledby="t-sobre">
      <Ficha a={sobre} id="t-sobre" abre={contato} />
      <div className="miolo">
        <div className="conto" data-obra>
          {sobre.conto.map((p, i) => <p key={p}>{p}{i === sobre.conto.length - 1 && <i data-mira="" />}</p>)}
        </div>
        <Fora fun={sobre.fun} />
        <Linhas linhas={sobre.fatos} />
      </div>
      <a className="botao so-fina" href="#contato" onClick={contato}>Falar comigo</a>
    </section>
  );
}
