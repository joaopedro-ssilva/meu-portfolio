// Um trabalho na parede. Todos têm o mesmo jeito: a arte, o nome, de quem é e a medida.
// Quem escolhe o da vez é o palco: ele põe data-mao aqui, a moldura verde acende e o vídeo toca.
import { useEffect, useRef } from "react";
import { mostra } from "./Visor.jsx";
import Codigo from "./Codigo.jsx";
import Dados from "./Dados.jsx";
import Etapa, { ETAPAS } from "./Festa.jsx";
import Seta from "./Seta.jsx";
import { calmo } from "../relogio.js";

export const Sel = () => <span className="sel" aria-hidden="true"><i /><i /><i /><i /></span>;

// o que gira sozinho: toca enquanto está na tela. O palco não mexe nele (data-gira). Um por parte, pra página não perder ritmo
function Gira({ src }) {
  const el = useRef(null);
  useEffect(() => { if (calmo) return; const f = el.current, io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return f.pause(); if (!f.src) f.src = src; f.play().catch(() => {}); }, { threshold: 0.15 }); io.observe(f.parentElement); return () => io.disconnect(); }, [src]);
  return <video ref={el} data-gira="" muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" onPlaying={(e) => e.target.classList.add("on")} />;
}

// os que são feitos na hora, em vez de imagem ou vídeo. Não abrem de perto
const VIVOS = { codigo: <Codigo />, dados: <Dados />, ...Object.fromEntries(ETAPAS.map((e) => [e, <Etapa key={e} qual={e} />])) };

export default function Obra({ o, lista, ordem }) {
  const el = useRef(null);
  return (
    <figure className={"obra-g" + (o.passo ? " degrau" : "")} style={{ "--f": o.forma, "--i": ordem }}>
      {VIVOS[o.tipo] ? <div className={"quadro vivo-" + o.tipo} data-obra>{VIVOS[o.tipo]}<Sel /></div> : (
        <button type="button" className="quadro" data-obra ref={el} aria-label={`Abrir ${o.nome}, ${o.de}`} onClick={() => mostra(lista, lista.indexOf(o), el.current)}>
          <img src={o.capa ?? o.src} alt="" loading="lazy" />
          {o.gira ? <Gira src={o.src} /> : o.tipo === "video" && <video data-src={o.src} data-em={o.em} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
          <Sel />
        </button>
      )}
      <figcaption>
        {o.passo ? <><b className="passo">{o.passo}</b><span className="porque">{o.porque}</span></> : <><b>{o.nome}</b><span>{o.de}</span>{o.liga ? <a className="medida" href={o.liga} target="_blank" rel="noreferrer">{o.curta}<Seta /></a> : o.curta && <em className={"medida" + (o.tipo === "video" ? " mini" : "")}>{o.curta}</em>}</>}
      </figcaption>
    </figure>
  );
}

export function Parede({ fileiras }) {
  const lista = fileiras.flat().filter((o) => !VIVOS[o.tipo]); let n = 0;
  return <div className="parede">{fileiras.map((f, i) => <div key={i} className={"fileira" + (f[0].passo ? " escada" : "")}>{f.map((o, j) => <Obra key={o.id} o={o} lista={lista} ordem={f[0].passo ? j : n++} />)}</div>)}</div>;
}
