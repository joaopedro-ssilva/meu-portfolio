// A camada do cursor João, por cima da página inteira. Quem mexe em tudo é o palco.js.
import { useEffect, useRef } from "react";
import { ligaPalco } from "./palco.js";
import Cursor from "./Cursor.jsx";

export default function Palco({ jeito, avisa, liga }) {
  const palco = useRef(null), joao = useRef(null);
  useEffect(() => { const l = ligaPalco({ palco: palco.current, joao: joao.current, fala: joao.current.querySelector(".fala") }, jeito, avisa); liga.current = l; return () => { l.limpa(); liga.current = null; }; }, []);
  return <div className="palco" ref={palco}><span className="joao" ref={joao}><Cursor fala=" " /></span></div>;
}
