import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// pede a foto e as fontes junto com a página, em vez de esperar o código e o estilo chegarem
const pede = (href, como, mais) => ({ tag: "link", attrs: { rel: "preload", as: como, href, ...mais }, injectTo: "head" });
const adianta = { name: "adianta", transformIndexHtml: { order: "post", handler: (_, { bundle }) => [pede("./eu/retrato.webp", "image", { fetchpriority: "high" }), ...Object.values(bundle ?? {}).filter((a) => a.fileName.endsWith(".woff2")).map((a) => pede("./" + a.fileName, "font", { type: "font/woff2", crossorigin: true }))] } };

// a foto que aparece quando mandam o link precisa do endereço completo. Na Vercel ele vem pronto, já com o domínio próprio se tiver um
const casa = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const capa = { name: "capa", transformIndexHtml: (html) => (casa ? html.replace('content="./capa.jpg"', `content="https://${casa}/capa.jpg"`) : html) };

// base relativa: a pasta pronta funciona em qualquer endereço ou subpasta
export default defineConfig({
  base: "./", plugins: [react(), adianta, capa],
  server: { port: 5204, strictPort: true }, preview: { port: 5205, strictPort: true },
  build: { assetsInlineLimit: 1024 },
});
