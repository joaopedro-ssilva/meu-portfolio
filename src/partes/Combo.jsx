// O Marketing: um trabalho só, com as quatro habilidades dentro. O vídeo anda e a lista acompanha: acende a que está aparecendo.
// Tocar numa habilidade leva o vídeo pro trecho dela. Tocar no vídeo abre ele inteiro, com som.
import { useRef, useState } from "react";
import { mostra } from "./Visor.jsx";
import { Sel } from "./Obra.jsx";

export default function Combo({ juntos }) {
  const { partes, obra } = juntos, [vez, poe] = useState(0), filme = useRef(null), quadro = useRef(null);
  const acompanha = () => { const t = filme.current.currentTime; poe(Math.max(0, partes.findLastIndex((p) => t >= p.em - 0.05))); };
  const pula = (i) => { poe(i); const f = filme.current; f.dataset.em = partes[i].em + 0.02; if (f.readyState) f.currentTime = partes[i].em + 0.02; };
  return (
    <div className="combo" data-obra>
      <ol className="juntos">
        {partes.map((p, i) => <li key={p.nome}><button type="button" data-viva={i === vez || undefined} aria-pressed={i === vez} onClick={() => pula(i)}><b>{p.nome}</b><span data-mira={i === vez || undefined}>{p.diz}</span></button></li>)}
      </ol>
      <figure className="obra-g" style={{ "--f": obra.forma }}>
        <button type="button" className="quadro" ref={quadro} aria-label={`Abrir ${obra.nome}, ${obra.de}, com som`} onClick={() => mostra([obra], 0, quadro.current)}>
          <img src={juntos.capa} alt="" loading="lazy" />
          <video ref={filme} data-src={juntos.src} data-em="0" muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" onTimeUpdate={acompanha} />
          <Sel />
        </button>
        <figcaption><b>{obra.nome}</b><span>{obra.de}</span><em className="medida mini">{obra.curta}</em></figcaption>
      </figure>
    </div>
  );
}
