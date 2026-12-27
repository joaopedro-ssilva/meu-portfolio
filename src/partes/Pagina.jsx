// A página de uma aba: a mesma folha, com tudo. No computador nada ao lado se mexe, só a parede troca. O endereço manda (rota.js).
import { useEffect, useRef } from "react";
import { Parede } from "./Obra.jsx";
import Ficha from "./Ficha.jsx";
import Miolo from "./Miolo.jsx";
import Combo from "./Combo.jsx";
import Seta from "./Seta.jsx";
import { abas } from "../dados/abas.js";
import { caminho, juntos, parede } from "../dados/obras.js";

export default function Pagina({ i, vaiPra, contato, fecha }) {
  const a = abas[i], p = parede[a.id], n = [1, 2, 3].map((k) => (i + k) % 4).find((k) => abas[k].falado) ?? i, s = abas[n], titulo = useRef(null);
  useEffect(() => { titulo.current.focus({ preventScroll: true }); const antes = document.title, k = (e) => { if (e.key === "Escape" && !document.querySelector("dialog[open]")) fecha(); }; document.title = `${a.nome}, João Pedro`; addEventListener("keydown", k); return () => { document.title = antes; removeEventListener("keydown", k); }; }, []);
  return (
    <article className={"pagina parte p-" + a.id} data-cor={a.id} aria-labelledby={"g-" + a.id}>
      <Ficha a={a} id={"g-" + a.id} pagina titulo={titulo} fecha={fecha} />
      <div className="miolo">
        {a.id === "marketing" && <><Combo juntos={juntos} /><h2 className="forte entre">{caminho}</h2></>}
        <Miolo p={p.tudo ?? p} pagina />
        <footer className="segue"><a className="proxima" href={"#/" + s.id} onClick={(e) => vaiPra(e, n)}><span>Próxima aba</span><b>{s.nome}</b><Seta /></a><a className="botao" href="#contato" onClick={contato}>Falar comigo</a></footer>
      </div>
    </article>
  );
}
