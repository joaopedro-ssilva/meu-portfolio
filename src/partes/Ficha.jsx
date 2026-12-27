// O nome da parte, a frase e o botão. No computador fica parada ao lado enquanto a parede corre; no celular abre a folha.
import Seta from "./Seta.jsx";

export default function Ficha({ a, id, pagina, titulo, abre, fecha }) {
  const T = pagina ? "h1" : "h2";
  return (
    <header className="cabecalho">
      <T id={id} ref={titulo} tabIndex={pagina ? -1 : undefined}>{a.nome}</T>
      <p className="forte">{a.forte}</p>
      {a.linha && <p className="linha">{a.linha}</p>}
      {pagina ? <button type="button" className="botao so-larga" onClick={fecha}>Voltar</button> : a.falado ? <a className="botao so-larga" href={"#/" + a.id} onClick={abre}>Ver tudo de {a.falado}<Seta /></a> : <a className="botao so-larga" href="#contato" onClick={abre}>Falar comigo</a>}
    </header>
  );
}
