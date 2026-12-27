import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Faixa from "./partes/Faixa.jsx";
import Palco from "./partes/Palco.jsx";
import Abertura from "./partes/Abertura.jsx";
import Parte from "./partes/Parte.jsx";
import Tira from "./partes/Tira.jsx";
import Sobre from "./partes/Sobre.jsx";
import Pagina from "./partes/Pagina.jsx";
import Fim from "./partes/Fim.jsx";
import Visor from "./partes/Visor.jsx";
import { abre, fecha, troca, useRota } from "./partes/rota.js";
import { abas, faixa } from "./dados/abas.js";
import { calmo } from "./relogio.js";

const outroLugar = (e) => e.metaKey || e.ctrlKey || e.shiftKey || e.button;

export default function App() {
  const rota = useRota(), [modo, poeModo] = useState(0), [onde, poeOnde] = useState({ parte: rota, rolou: rota >= 0 });
  const jeito = useRef(null), palco = useRef(null), saiu = useRef(null), rotaAntes = useRef(-1), depois = useRef(null);
  jeito.current = { rota, modo };

  const rola = useCallback((y, jeito) => scrollTo({ top: Math.round(y), behavior: calmo ? "auto" : (jeito ?? "smooth") }), []);
  const topo = (i) => (palco.current?.topos()[i] ?? 0) - palco.current.faixa() + palco.current.canto(); // passa do canto redondo: a tela fica inteira na cor da folha
  const vai = useCallback((i, jeito) => rola(Math.ceil(topo(i)), jeito), [rola]), praFim = useCallback((jeito) => rola(document.documentElement.scrollHeight, jeito), [rola]);

  // abriu uma página: guarda onde estava. Fechou: volta pro mesmo lugar. Tudo antes de a tela ser pintada, pra nada pular
  useLayoutEffect(() => {
    const a = rotaAntes.current; if (a === rota) return; rotaAntes.current = rota; palco.current?.zera();
    if (rota >= 0) { scrollTo(0, 0); palco.current?.mede(); return; }
    palco.current.mede(); const d = depois.current; depois.current = null; if (d) d(); else if (saiu.current != null) scrollTo(0, saiu.current); else vai(a, "auto"); saiu.current = null; history.scrollRestoration = "auto"; document.querySelector(`.correr [data-i="${a}"] .cabecalho .botao`)?.focus({ preventScroll: true });
  }, [rota, vai]);

  const abrePagina = useCallback((e, i) => { if (outroLugar(e)) return; e.preventDefault(); if (rota < 0) { saiu.current = scrollY; abre(i); } else troca(i); }, [rota]);
  // na página inicial a aba rola até a parte dela. Dentro de uma página, abre a outra, e a da vez fecha. Quem não tem página (Design, Motion e o Sobre) volta pra inicial, na parte dela
  const toca = useCallback((e, i) => { if (outroLugar(e)) return; e.preventDefault(); if (rota < 0) vai(i); else if (i === rota) fecha(); else if (!abas[i]?.falado) { depois.current = () => vai(i, "auto"); fecha(); } else troca(i); }, [rota, vai]);
  const contato = useCallback((e) => { e.preventDefault(); if (rota < 0) return praFim(); depois.current = () => praFim("auto"); fecha(); }, [rota, praFim]);
  const inicio = useCallback((e) => { e.preventDefault(); if (rota < 0) return rola(0); depois.current = () => scrollTo(0, 0); fecha(); }, [rota, rola]);

  const viva = rota >= 0 ? rota : onde.rolou && onde.parte < 5 ? onde.parte : -1;
  return (
    <>
      <Faixa viva={viva} rota={rota} rolou={rota >= 0 || onde.rolou} toca={toca} inicio={inicio} contato={contato} />
      <main className="tudo">
        <Palco jeito={jeito} avisa={poeOnde} liga={palco} />
        <div className="correr" hidden={rota >= 0}>
          <Abertura modo={modo} poeModo={poeModo} vai={vai} longe={rota >= 0 || onde.rolou} />
          <Tira palavras={faixa} />
          {abas.map((a, i) => <Parte key={a.id} i={i} abre={abrePagina} />)}
          <Sobre contato={contato} />
          <Fim inicio={inicio} />
        </div>
        {rota >= 0 && <Pagina key={rota} i={rota} vaiPra={abrePagina} contato={contato} fecha={fecha} />}
      </main>
      <Visor />
    </>
  );
}
