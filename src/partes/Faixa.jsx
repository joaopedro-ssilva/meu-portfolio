// A faixa do alto: as quatro abas e o Sobre, sempre à mão. A da vez tem a cor da página, como no navegador.
import { abas } from "../dados/abas.js";
import { sobre } from "../dados/eu.js";

export default function Faixa({ viva, rota, rolou, toca, inicio, contato }) {
  return (
    <header className={"faixa" + (rolou ? " rolou" : "")}>
      <a className="marca" href="#inicio" onClick={inicio}>João Pedro</a>
      <nav className="abas" aria-label="Áreas">
        {[...abas, sobre].map((a, i) => (
          <a key={a.id} href={(a === sobre ? "#" : "#/") + a.id} className="aba" data-cor={i === viva ? a.id : undefined} aria-current={i === viva ? (rota === i ? "page" : "true") : undefined} aria-label={rota === i ? `Fechar ${a.nome}` : undefined} onClick={(e) => toca(e, i)}>
            <span className="longo">{a === sobre ? a.curto : a.nome}</span><span className="curto">{a.curto}</span>{rota === i && <svg className="xis" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19" /></svg>}
          </a>
        ))}
      </nav>
      <a className="botao fala-comigo" href="#contato" onClick={contato} aria-label="Falar comigo"><span>Falar comigo</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4Z" /></svg></a>
    </header>
  );
}
