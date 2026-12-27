// O que vai do lado da ficha: a parede de trabalhos ou, em tecnologia, blocos com título, parede e linhas de texto.
import { Parede } from "./Obra.jsx";
import Seta from "./Seta.jsx";
import { useFileiras } from "./tela.js";

export const Linhas = ({ linhas }) => <dl className="fatos">{linhas.map(([a, b, liga]) => <div key={a}><dt>{a}</dt><dd>{b}{liga && <a className="medida" href={liga} target="_blank" rel="noreferrer">código<Seta /></a>}</dd></div>)}</dl>;

function Bloco({ b, N }) {
  const fileiras = useFileiras(b);
  return <section className="bloco"><header><N className="nome-bloco">{b.nome}</N>{b.diz && <p>{b.diz}</p>}</header>{fileiras && <Parede fileiras={fileiras} />}{b.linhas && <Linhas linhas={b.linhas} />}</section>;
}
export default function Miolo({ p, pagina }) {
  const fileiras = useFileiras(p);
  return p.blocos ? p.blocos.map((b) => <Bloco key={b.nome} b={b} N={pagina ? "h2" : "h3"} />) : <Parede fileiras={fileiras} />;
}
