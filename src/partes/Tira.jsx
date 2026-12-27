// A faixa de palavras no pé da abertura: ela fecha a primeira tela. O til do João separa uma palavra da outra. Quem faz andar é o palco.js.
import { useMiuda } from "./tela.js";

// o til do Ã da Inter Tight 800, em contorno
const TIL = "M442-797.5C424.8-797.5 409.9-800.2 397.4-805.7C384.8-811.1 373.8-817.5 364.3-824.9C354.8-832.2 345.9-838.6 337.8-844C329.7-849.5 321.5-852.2 313-852.2C302.2-852.2 293.8-847.7 288-838.7C282.1-829.6 278.9-817 278.2-800.9L188.9-800.9C189.8-847.8 200.8-883.1 221.8-906.9C242.7-930.8 269.2-942.7 301.2-942.7C318.2-942.7 333-940 345.6-934.6C358.2-929.2 369.2-922.9 378.8-915.7C388.4-908.5 397.2-902.2 405.3-896.8C413.4-891.5 421.7-888.8 430.1-888.8C442.6-888.8 451.6-893.2 457-902.1C462.4-911.1 465.3-923.7 465.9-939.9L554.1-939.9C553.4-893.8 542.3-858.6 520.9-834.1C499.6-809.7 473.2-797.5 442-797.5Z";

export default function Tira({ palavras }) {
  const vezes = useMiuda() ? 3 : 6;
  return (
    <div className="tira" aria-hidden="true"><div className="trilho">
      {Array.from({ length: vezes }, (_, i) => <span key={i} className="leva">{palavras.map((p) => <span key={p}>{p}<svg viewBox="188.9 -942.7 365.2 145.2"><path d={TIL} /></svg></span>)}</span>)}
    </div></div>
  );
}
