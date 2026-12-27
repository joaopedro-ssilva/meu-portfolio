// O Marketing: uma festa de exemplo com as quatro habilidades. O celular troca de tela e a lista acompanha: acende a que está aparecendo.
// Tocar numa habilidade leva pra tela dela. As telas são desenhadas no Festa.jsx.
import { useEffect, useRef, useState } from "react";
import { Cena, Tela } from "./Festa.jsx";
import { Sel } from "./Obra.jsx";
import { anda, calmo } from "../relogio.js";

export default function Combo({ juntos }) {
  const { partes } = juntos, [c, poe] = useState({ vez: 0, antes: -1, n: 0 }), raiz = useRef(null), conta = useRef(0);
  const vai = (qual) => { conta.current = 0; poe((x) => { const vez = qual ?? (x.vez + 1) % partes.length; return vez === x.vez ? x : { vez, antes: x.vez, n: x.n + 1 }; }); };
  // só conta o tempo com o celular à vista
  useEffect(() => { if (calmo) return; const tela = raiz.current.querySelector(".tela"); return anda((_, dt) => { if (!tela.classList.contains("ve") || document.hidden) return; conta.current += dt; if (conta.current > 5.2) vai(); }); }, []);
  const telas = [[c.antes, c.n - 1, " foi"], [c.vez, c.n, c.n ? " vem" : ""]].filter(([i]) => i >= 0);
  return (
    <div className="combo" data-obra ref={raiz}>
      <ol className="juntos">
        {partes.map((p, i) => <li key={p.nome}><button type="button" data-viva={i === c.vez || undefined} aria-pressed={i === c.vez} onClick={() => vai(i)}><b>{p.nome}</b><span data-mira={i === c.vez || undefined}>{p.diz}</span></button></li>)}
      </ol>
      <figure className="obra-g" style={{ "--f": 9 / 16 }}>
        <div className="quadro vivo-festa"><Tela>{telas.map(([i, n, jeito]) => <div key={n} className={"cena" + jeito}><Cena qual={partes[i].cena} /></div>)}</Tela><Sel /></div>
        <figcaption><b>{juntos.nome}</b><span>{juntos.de}</span></figcaption>
      </figure>
    </div>
  );
}
