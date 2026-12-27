// O endereço manda: #/ia abre a página da aba, e o voltar do navegador fecha. Só tem página a aba com "falado".
import { useSyncExternalStore } from "react";
import { abas } from "../dados/abas.js";

const le = () => abas.findIndex((a) => a.falado && location.hash === "#/" + a.id), avisa = () => dispatchEvent(new Event("rota"));
const ouve = (f) => { for (const n of ["popstate", "hashchange", "rota"]) addEventListener(n, f); return () => { for (const n of ["popstate", "hashchange", "rota"]) removeEventListener(n, f); }; };
export const useRota = () => useSyncExternalStore(ouve, le);
// enquanto tem página aberta, quem decide onde a inicial para é o site: sem isso o navegador volta pra folha de onde a pessoa saiu
export const abre = (i) => { history.scrollRestoration = "manual"; history.pushState({ dentro: true }, "", "#/" + abas[i].id); avisa(); };
// de uma página pra outra não empilha: um voltar só já leva pro começo
export const troca = (i) => { history.replaceState(history.state, "", "#/" + abas[i].id); avisa(); };
export const fecha = () => { if (history.state?.dentro) return history.back(); history.replaceState(null, "", location.pathname + location.search); avisa(); };
