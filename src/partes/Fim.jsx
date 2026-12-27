// O fim: papel vira preto, "Manda um oi" e os contatos. A foto aparece só miúda, como o ponto final da frase.
import { useState } from "react";
import Seta from "./Seta.jsx";
import { contatos } from "../dados/eu.js";

export default function Fim({ inicio }) {
  const [mira, poeMira] = useState(0);
  return (
    <section className="fim" id="contato" aria-labelledby="t-fim">
      <div className="fim-meio">
        <div>
          <h2 className="oi" id="t-fim">Manda <span>um oi<img src="./eu/ponto.webp" width="256" height="256" alt="" loading="lazy" /></span></h2>
          <p className="sou">Festa, marca, site ou uma ideia que ainda não tem nome. Me conta.</p>
        </div>
        <nav className="contatos" aria-label="Contato">{contatos.map((c, i) => { const T = c.url ? "a" : "span"; return <T key={c.nome} className={c.url ? "" : "falta"} data-mira={i === mira || undefined} onPointerEnter={() => poeMira(i)} {...(c.url && { href: c.url, target: "_blank", rel: "noopener" })}><b>{c.nome}</b><span>{c.url ? c.linha : c.falta}{c.url && <Seta />}</span></T>; })}</nav>
      </div>
      <p className="tchau"><span>Já pode fechar as abas.</span><a href="#inicio" onClick={inicio}>Voltar pro começo</a></p>
    </section>
  );
}
