// Uma aba na página inicial. Cada uma é uma folha com a cor dela, que sobe por cima da anterior (as cores moram no estilo.css, em data-cor).
import Ficha, { Chama } from "./Ficha.jsx";
import Miolo from "./Miolo.jsx";
import Combo from "./Combo.jsx";
import Seta from "./Seta.jsx";
import { abas } from "../dados/abas.js";
import { juntos, parede } from "../dados/obras.js";

export default function Parte({ i, abre }) {
  const a = abas[i], vai = (e) => abre(e, i);
  return (
    <section className={"parte p-" + a.id} data-i={i} data-cor={a.id} id={a.id} aria-labelledby={"t-" + a.id}>
      <Ficha a={a} id={"t-" + a.id} abre={vai} />
      <div className="miolo">{a.id === "marketing" ? <Combo juntos={juntos} /> : <Miolo p={parede[a.id]} />}</div>
      {a.convite ? <Chama a={a} fina /> : <a className="botao claro so-fina" href={"#/" + a.id} onClick={vai}>Ver tudo de {a.falado}<Seta /></a>}
    </section>
  );
}
