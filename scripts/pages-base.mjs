/**
 * Só para o GitHub Pages: o site fica em /oliver-painting/ em vez da raiz.
 * Acrescenta o prefixo aos caminhos absolutos de imagens e ícones escritos no
 * código (ex.: "/images/...") dentro de dist/. O build para a HostGator não usa este script.
 * Uso: node scripts/pages-base.mjs /oliver-painting/
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2];
if (!base || !base.startsWith("/") || !base.endsWith("/")) {
  console.error("Indique a base, ex.: /oliver-painting/");
  process.exit(1);
}
const dist = join(import.meta.dirname, "..", "dist");
const re = /(["'`(=]\s*|,\s*)\/(images|favicon\.svg|apple-touch-icon\.png)/g;

let changed = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(js|html|css|json|webmanifest)$/.test(name)) continue;
    const src = readFileSync(p, "utf8");
    const out = src.replace(re, (_, pre, rest) => `${pre}${base}${rest}`);
    if (out !== src) { writeFileSync(p, out); changed++; }
  }
};
walk(dist);
console.log(`Prefixo ${base} aplicado em ${changed} ficheiros.`);
