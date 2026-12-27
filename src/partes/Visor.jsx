// Ver de perto. A arte sai do lugar em que estava, cresce até o meio da tela e volta pra lá quando fecha.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { calmo } from "../relogio.js";

let chama = () => {}; export const mostra = (obras, i, el) => chama({ obras, i, el });
const LENTO = "cubic-bezier(.16, 1, .3, 1)";

export default function Visor() {
  const [v, poe] = useState(null), dlg = useRef(null), quadro = useRef(null), de = useRef(null), saindo = useRef(false);
  useEffect(() => { chama = (x) => { de.current = x.el; saindo.current = false; poe({ obras: x.obras, i: x.i, novo: true }); }; return () => { chama = () => {}; }; }, []);
  const o = v?.obras[v.i];

  // onde a arte estava, dito como transformação a partir do meio da tela
  const lugar = () => { const el = de.current, q = quadro.current; if (!el?.isConnected || !q) return null; const a = el.getBoundingClientRect(), b = q.getBoundingClientRect(); if (a.bottom < 0 || a.top > innerHeight || a.right < 0 || a.left > innerWidth) return null; const giro = parseFloat(el.dataset.giro || 0) + parseFloat(getComputedStyle(el).getPropertyValue("--tomba") || 0); return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) rotate(${giro}deg) scale(${el.offsetWidth / q.offsetWidth})`; };
  useLayoutEffect(() => {
    if (!v?.novo) return; const d = dlg.current; if (!d.open) d.showModal(); d.querySelector(".fecha").focus({ preventScroll: true }); document.documentElement.classList.add("vendo"); if (calmo) return; const t = lugar(), el = de.current;
    if (t) { el.style.visibility = "hidden"; const x = quadro.current.animate([{ transform: t }, { transform: "none" }], { duration: 620, easing: LENTO }); x.finished.catch(() => {}); } else quadro.current.animate([{ transform: "translateY(40px) scale(.94)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, easing: LENTO });
  }, [v]);
  const fim = useCallback(() => { const el = de.current; if (el) el.style.visibility = ""; document.documentElement.classList.remove("vendo"); dlg.current?.close(); poe(null); el?.focus?.({ preventScroll: true }); }, []);
  const fecha = useCallback(() => { if (saindo.current) return; saindo.current = true; const t = !calmo && v?.novo && lugar(), d = dlg.current; d.classList.add("saindo"); const a = quadro.current.animate(t ? [{ transform: "none" }, { transform: t }] : [{ transform: "none", opacity: 1 }, { transform: "translateY(30px) scale(.96)", opacity: 0 }], { duration: calmo ? 1 : t ? 460 : 260, easing: "cubic-bezier(.6, 0, .2, 1)", fill: "forwards" }); a.onfinish = a.oncancel = () => { d.classList.remove("saindo"); fim(); }; }, [v, fim]);
  const muda = useCallback((p) => { if (de.current) de.current.style.visibility = ""; poe((x) => x && { ...x, i: (x.i + p + x.obras.length) % x.obras.length, novo: false }); }, []);

  if (!v) return <dialog className="visor" ref={dlg} />;
  return (
    <dialog className="visor aberto" ref={dlg} aria-label={o.nome} onCancel={(e) => { e.preventDefault(); fecha(); }} onClick={(e) => { if (!e.target.closest(".obra, .placa, .passa, .fecha")) fecha(); }}
      onKeyDown={(e) => { if (v.obras.length > 1 && e.target.tagName !== "VIDEO" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) muda(e.key === "ArrowRight" ? 1 : -1); }}>
      <div className="obra" ref={quadro} style={{ "--forma": o.forma }}>
        {o.tipo === "video" ? <video key={o.id} src={o.grande} poster={o.capa} controls autoPlay playsInline loop /> : <><img src={o.src} alt="" /><img key={o.id} className="fina" src={o.grande} alt={`${o.nome}, ${o.de}`} onLoad={(e) => e.target.classList.add("ok")} /></>}
      </div>
      <p className="placa"><b>{o.nome}</b><span>{o.de}</span><em>{o.medida}</em></p>
      {v.obras.length > 1 && <><button className="passa antes" type="button" onClick={() => muda(-1)} aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" /></svg></button><button className="passa depois" type="button" onClick={() => muda(1)} aria-label="Próxima"><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8" /></svg></button></>}
      <button className="fecha" type="button" onClick={fecha} aria-label="Fechar" autoFocus><svg viewBox="0 0 24 24"><path d="M5 5 19 19M19 5 5 19" /></svg></button>
    </dialog>
  );
}
