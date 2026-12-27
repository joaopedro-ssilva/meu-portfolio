// Tela estreita (celular, tablet em pé, meia janela): uma coluna só. Miúda é só o celular.
import { useSyncExternalStore } from "react";
const faz = (regra) => { const q = matchMedia(regra); return () => useSyncExternalStore((f) => { q.addEventListener("change", f); return () => q.removeEventListener("change", f); }, () => q.matches); };
export const useEstreito = faz("(max-width: 1000px), (max-aspect-ratio: 1/1)"), useMiuda = faz("(max-width: 699px)");
// as fileiras de cada tela
export const useFileiras = (p) => { const e = useEstreito(), m = useMiuda(); return m ? p.fina : e ? (p.media ?? p.larga) : p.larga; };
